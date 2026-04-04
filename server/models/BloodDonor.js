import mongoose from 'mongoose'

const bloodDonorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  name: { type: String, required: true, trim: true },
  bloodGroup: {
    type: String,
    required: true,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  },
  phone: {
    type: String,
    required: true,
    // Phone is masked in public queries; full access for admin
  },
  email: { type: String, default: '' },
  city: { type: String, required: true },
  state: { type: String, default: 'Telangana' },
  area: { type: String, default: '' },
  lastDonated: { type: Date, default: null },
  isAvailable: { type: Boolean, default: true },
  isActive: { type: Boolean, default: true },
  isVerified: { type: Boolean, default: false },
  donationCount: { type: Number, default: 0 },
  // Privacy
  showPhone: { type: Boolean, default: false }, // Only show phone to verified requestors
  consentGiven: { type: Boolean, default: false },
  // Health info (optional)
  weight: { type: Number, default: null }, // kg
  age: { type: Number, default: null },
}, {
  timestamps: true,
})

bloodDonorSchema.index({ bloodGroup: 1, city: 1, isAvailable: 1 })
bloodDonorSchema.index({ city: 1 })
bloodDonorSchema.index({ isAvailable: 1 })

export default mongoose.model('BloodDonor', bloodDonorSchema)
