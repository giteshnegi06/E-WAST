import mongoose from 'mongoose'

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true },
  phone: { type: String, default: '' },
  reason: { type: String, required: true },
  message: { type: String, required: true, minlength: 10 },
  wantsToVolunteer: { type: Boolean, default: false },
  status: {
    type: String,
    enum: ['new', 'read', 'replied', 'resolved'],
    default: 'new',
  },
  ipAddress: { type: String, default: '' },
  adminNote: { type: String, default: '' },
}, {
  timestamps: true,
})

contactSchema.index({ status: 1 })
contactSchema.index({ createdAt: -1 })

export default mongoose.model('Contact', contactSchema)
