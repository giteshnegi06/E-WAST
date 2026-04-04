import express from 'express'
import Razorpay from 'razorpay'
import crypto from 'crypto'
import Payment from '../models/Payment.js'
import Registration from '../models/Registration.js'
import { protect } from '../middlewares/auth.js'
import { AppError } from '../middlewares/errorHandler.js'

import dotenv from 'dotenv';

dotenv.config();
const router = express.Router()

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
})

// POST /api/payments/create-order
router.post('/create-order', protect, async (req, res) => {
  const { registrationId } = req.body
  if (!registrationId) throw new AppError('Registration ID required', 400)

  const registration = await Registration.findOne({
    _id: registrationId,
    user: req.user.id,
  }).populate('event', 'teamFee individualFee title')

  if (!registration) throw new AppError('Registration not found', 404)
  if (registration.status !== 'pending_payment') throw new AppError('Payment already processed', 400)

  const amount = registration.type === 'team'
    ? registration.event.teamFee
    : registration.event.individualFee

  const amountPaise = amount * 100 // Razorpay works in paise

  const order = await razorpay.orders.create({
    amount: amountPaise,
    currency: 'INR',
    receipt: registration.uniqueId,
    notes: {
      registrationId: registration._id.toString(),
      eventTitle: registration.event.title,
      userId: req.user.id,
    },
  })

  const payment = await Payment.create({
    registration: registration._id,
    user: req.user.id,
    event: registration.event._id,
    razorpayOrderId: order.id,
    amount: amountPaise,
  })

  registration.paymentId = payment._id
  await registration.save()

  res.json({
    success: true,
    data: {
      orderId: order.id,
      amount: amountPaise,
      currency: 'INR',
      keyId: process.env.RAZORPAY_KEY_ID,
      name: 'DJ Nation',
      description: registration.event.title,
      prefill: {
        name: registration.captainName,
        email: registration.captainEmail,
        contact: registration.captainPhone,
      },
    },
  })
})

// POST /api/payments/verify
router.post('/verify', protect, async (req, res) => {
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature, registrationId } = req.body

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    throw new AppError('Payment verification data incomplete', 400)
  }

  // Verify signature
  const body = `${razorpayOrderId}|${razorpayPaymentId}`
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest('hex')

  if (expectedSignature !== razorpaySignature) {
    throw new AppError('Payment signature verification failed', 400)
  }

  // Update payment record
  const payment = await Payment.findOneAndUpdate(
    { razorpayOrderId },
    {
      razorpayPaymentId,
      razorpaySignature,
      status: 'paid',
      paidAt: new Date(),
    },
    { new: true }
  )

  if (!payment) throw new AppError('Payment record not found', 404)

  // Update registration status
  await Registration.findByIdAndUpdate(payment.registration, {
    status: 'pending_approval',
    confirmationSent: false,
  })

  // TODO: trigger email/SMS confirmation (async)

  res.json({ success: true, message: 'Payment verified successfully', data: payment })
})

// POST /api/payments/webhook — Razorpay webhook
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const signature = req.headers['x-razorpay-signature']
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET

  const expectedSignature = crypto
    .createHmac('sha256', webhookSecret)
    .update(req.body)
    .digest('hex')

  if (expectedSignature !== signature) {
    return res.status(400).json({ success: false, message: 'Invalid webhook signature' })
  }

  const event = JSON.parse(req.body)

  if (event.event === 'payment.captured') {
    const { order_id, id: paymentId } = event.payload.payment.entity
    await Payment.findOneAndUpdate(
      { razorpayOrderId: order_id },
      { status: 'paid', razorpayPaymentId: paymentId, webhookReceived: true, paidAt: new Date() }
    )
  }

  if (event.event === 'payment.failed') {
    const { order_id } = event.payload.payment.entity
    await Payment.findOneAndUpdate({ razorpayOrderId: order_id }, { status: 'failed', webhookReceived: true })
  }

  res.status(200).json({ received: true })
})

export default router
