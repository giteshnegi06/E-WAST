import express from 'express'
import BloodDonor from '../models/BloodDonor.js'
import { protect, authorize, optionalAuth } from '../middlewares/auth.js'
import { AppError } from '../middlewares/errorHandler.js'

const router = express.Router()

// GET /api/blood — Public: list donors (phone masked)
router.get('/', optionalAuth, async (req, res) => {
  const { bloodGroup, city, available, page = 1, limit = 20 } = req.query
  const filter = { isActive: true }
  if (bloodGroup) filter.bloodGroup = bloodGroup
  if (city) filter.city = new RegExp(city, 'i')
  if (available === 'true') filter.isAvailable = true

  const total = await BloodDonor.countDocuments(filter)
  let donors = await BloodDonor.find(filter)
    .sort({ isAvailable: -1, donationCount: -1 })
    .skip((+page - 1) * +limit)
    .limit(+limit)
    .lean()

  // Mask phone for public access
  const isAdmin = req.user?.role === 'admin'
  donors = donors.map((d) => ({
    ...d,
    phone: isAdmin ? d.phone : d.phone.replace(/.(?=.{4})/g, '*'),
    email: isAdmin ? d.email : undefined,
  }))

  res.json({
    success: true,
    data: donors,
    pagination: {
      total,
      page: +page,
      pages: Math.ceil(total / +limit),
    },
  })
})

// POST /api/blood/register — Authenticated user
router.post('/register', protect, async (req, res) => {
  const { name, bloodGroup, phone, city, area, lastDonated, age, weight, consentGiven } = req.body

  if (!consentGiven) throw new AppError('Consent is required to register as a donor', 400)

  const existing = await BloodDonor.findOne({ phone })
  if (existing) throw new AppError('This phone number is already registered as a donor', 409)

  const donor = await BloodDonor.create({
    user: req.user.id,
    name,
    bloodGroup,
    phone,
    city,
    area,
    lastDonated: lastDonated || null,
    age,
    weight,
    consentGiven: true,
  })

  res.status(201).json({ success: true, data: donor, message: 'Registered as blood donor successfully' })
})

// POST /api/blood/emergency — Public: emergency donor search
router.post('/emergency', async (req, res) => {
  const { bloodGroup, city, patientName, hospital, requesterPhone } = req.body

  if (!bloodGroup || !city) throw new AppError('Blood group and city are required', 400)

  const donors = await BloodDonor.find({
    bloodGroup,
    city: new RegExp(city, 'i'),
    isAvailable: true,
    isActive: true,
  }).limit(10).lean()

  // In production: trigger SMS/WhatsApp to matched donors
  // TODO: sendSMS(donors, emergencyDetails)

  res.json({
    success: true,
    matched: donors.length,
    message: `Found ${donors.length} available donor(s). They will be notified.`,
  })
})

// Admin: get full donor with phone
router.get('/:id', protect, authorize('admin'), async (req, res) => {
  const donor = await BloodDonor.findById(req.params.id).populate('user', 'name email')
  if (!donor) throw new AppError('Donor not found', 404)
  res.json({ success: true, data: donor })
})

// PATCH /api/blood/:id/availability
router.patch('/:id/availability', protect, async (req, res) => {
  const { isAvailable } = req.body
  const donor = await BloodDonor.findOne({ _id: req.params.id, user: req.user.id })
  if (!donor) throw new AppError('Donor record not found', 404)
  donor.isAvailable = isAvailable
  await donor.save()
  res.json({ success: true, message: `Availability updated`, data: donor })
})

export default router
