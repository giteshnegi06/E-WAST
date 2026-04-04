import mongoose from 'mongoose'

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  category: {
    type: String,
    required: true,
    enum: ['Football', 'Cricket', 'Kabaddi', 'Athletics', 'Basketball', 'Volleyball', 'Other'],
  },
  description: { type: String, required: true },
  longDescription: { type: String, default: '' },
  banner: { type: String, default: null }, // Cloudinary URL
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  registrationDeadline: { type: Date, required: true },
  venue: { type: String, required: true },
  address: { type: String, default: '' },
  registrationType: {
    type: String,
    enum: ['individual', 'team', 'both'],
    default: 'team',
  },
  teamSize: { min: Number, max: Number },
  maxParticipants: { type: Number, default: 0 }, // 0 = unlimited
  maxTeams: { type: Number, default: 0 },
  individualFee: { type: Number, default: 0 },
  teamFee: { type: Number, default: 0 },
  currency: { type: String, default: 'INR' },
  prizePool: { type: String, default: '' },
  prizes: [String],
  rules: [String],
  sports: [String],
  status: {
    type: String,
    enum: ['draft', 'published', 'registration_closed', 'ongoing', 'completed', 'cancelled'],
    default: 'draft',
  },
  featured: { type: Boolean, default: false },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, {
  timestamps: true,
})

eventSchema.index({ slug: 1 })
eventSchema.index({ status: 1 })
eventSchema.index({ category: 1 })
eventSchema.index({ startDate: 1 })

export default mongoose.model('Event', eventSchema)
