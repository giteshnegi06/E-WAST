import express from 'express'
import Registration from '../models/Registration.js'
import { protect, authorize } from '../middlewares/auth.js'
import { AppError } from '../middlewares/errorHandler.js'

const router = express.Router()

// POST /api/registrations
router.post('/', protect, async (req, res) => {
  const { eventId, type, teamName, captainName, captainPhone, captainEmail, members, sport } = req.body
  if (!eventId || !type || !captainName || !captainPhone || !captainEmail) {
    throw new AppError('Required fields missing', 400)
  }
  const registration = await Registration.create({
    event: eventId,
    user: req.user.id,
    type,
    teamName: teamName || '',
    captainName,
    captainPhone,
    captainEmail,
    members: members || [],
    sport: sport || '',
  })
  res.status(201).json({ success: true, data: registration })
})

// GET /api/registrations/me
router.get('/me', protect, async (req, res) => {
  const registrations = await Registration.find({ user: req.user.id })
    .populate('event', 'title category startDate')
    .sort({ createdAt: -1 })
  res.json({ success: true, data: registrations })
})

// GET /api/registrations — Admin
router.get('/', protect, authorize('admin'), async (req, res) => {
  const { eventId, status, page = 1, limit = 20 } = req.query
  const filter = {}
  if (eventId) filter.event = eventId
  if (status) filter.status = status
  const total = await Registration.countDocuments(filter)
  const registrations = await Registration.find(filter)
    .populate('event', 'title category')
    .populate('user', 'name email phone')
    .sort({ createdAt: -1 })
    .skip((+page - 1) * +limit)
    .limit(+limit)
  res.json({ success: true, data: registrations, total })
})

// PATCH /api/registrations/:id/status — Admin
router.patch('/:id/status', protect, authorize('admin'), async (req, res) => {
  const { status, adminNote } = req.body
  const reg = await Registration.findByIdAndUpdate(
    req.params.id,
    { status, adminNote: adminNote || '' },
    { new: true, runValidators: true }
  )
  if (!reg) throw new AppError('Registration not found', 404)
  // TODO: send email notification on approval/rejection
  res.json({ success: true, data: reg })
})

export default router
