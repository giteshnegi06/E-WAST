import mongoose from 'mongoose'

const paymentSchema = new mongoose.Schema({
  registration: { type: mongoose.Schema.Types.ObjectId, ref: 'Registration', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  razorpayOrderId: { type: String, required: true, unique: true },
  razorpayPaymentId: { type: String, default: null },
  razorpaySignature: { type: String, default: null },
  amount: { type: Number, required: true }, // in paise
  currency: { type: String, default: 'INR' },
  status: {
    type: String,
    enum: ['created', 'paid', 'failed', 'refunded'],
    default: 'created',
  },
  refundId: { type: String, default: null },
  refundAmount: { type: Number, default: 0 },
  notes: { type: mongoose.Schema.Types.Mixed, default: {} },
  paidAt: { type: Date, default: null },
  webhookReceived: { type: Boolean, default: false },
}, {
  timestamps: true,
})

paymentSchema.index({ razorpayOrderId: 1 })
paymentSchema.index({ razorpayPaymentId: 1 })
paymentSchema.index({ user: 1, status: 1 })

export default mongoose.model('Payment', paymentSchema)
