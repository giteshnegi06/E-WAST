import mongoose from 'mongoose'
import shortUUID from 'short-uuid'

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: String,
  idProof: String, // Cloudinary URL
  isVerified: { type: Boolean, default: false },
}, { _id: false })

const registrationSchema = new mongoose.Schema({
  uniqueId: {
    type: String,
    unique: true,
    default: () => `DJN-${shortUUID.generate().slice(0, 8).toUpperCase()}`,
  },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['individual', 'team'], required: true },
  teamName: { type: String, default: '' },
  captainName: { type: String, required: true },
  captainPhone: { type: String, required: true },
  captainEmail: { type: String, required: true },
  sport: { type: String, default: '' },
  members: [memberSchema],
  documents: [String], // Cloudinary URLs
  paymentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment', default: null },
  status: {
    type: String,
    enum: ['pending_payment', 'pending_approval', 'approved', 'rejected', 'cancelled'],
    default: 'pending_payment',
  },
  adminNote: { type: String, default: '' },
  confirmationSent: { type: Boolean, default: false },
  receiptUrl: { type: String, default: null },
  qrCode: { type: String, default: null },
  checkedIn: { type: Boolean, default: false },
  checkedInAt: { type: Date, default: null },
}, {
  timestamps: true,
})

registrationSchema.index({ uniqueId: 1 })
registrationSchema.index({ event: 1, user: 1 })
registrationSchema.index({ status: 1 })
registrationSchema.index({ event: 1, status: 1 })

export default mongoose.model('Registration', registrationSchema)
