import express from 'express'
import Contact from '../models/Contact.js'
import { protect, authorize } from '../middlewares/auth.js'
import { AppError } from '../middlewares/errorHandler.js'

const router = express.Router()

// POST /api/contact — Public
router.post('/', async (req, res) => {
  const { name, email, phone, reason, message, wantsToVolunteer } = req.body
  if (!name || !email || !message || !reason) throw new AppError('Name, email, reason and message are required', 400)
  if (message.length < 10) throw new AppError('Message too short (min 10 characters)', 400)

  const contact = await Contact.create({
    name,
    email: email.toLowerCase(),
    phone,
    reason,
    message,
    wantsToVolunteer: !!wantsToVolunteer,
    ipAddress: req.ip,
  })

  // TODO: sendEmail to admin on new contact
  res.status(201).json({ success: true, message: 'Message received. We will respond within 24 hours.' })
})

// GET /api/contact — Admin
router.get('/', protect, authorize('admin'), async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query
  const filter = status ? { status } : {}
  const contacts = await Contact.find(filter)
    .sort({ createdAt: -1 })
    .skip((+page - 1) * +limit)
    .limit(+limit)
  const total = await Contact.countDocuments(filter)
  res.json({ success: true, data: contacts, total })
})

// PATCH /api/contact/:id/status — Admin
router.patch('/:id/status', protect, authorize('admin'), async (req, res) => {
  const { status, adminNote } = req.body
  const contact = await Contact.findByIdAndUpdate(
    req.params.id,
    { status, adminNote },
    { new: true }
  )
  if (!contact) throw new AppError('Contact not found', 404)
  res.json({ success: true, data: contact })
})

export default router
