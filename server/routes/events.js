import express from 'express'
import Event from '../models/Event.js'
import { protect, authorize } from '../middlewares/auth.js'
import { AppError } from '../middlewares/errorHandler.js'

const router = express.Router()

// GET /api/events — Public: list published events
router.get('/', async (req, res) => {
  const { category, status = 'published', featured, page = 1, limit = 12 } = req.query
  const filter = { status }
  if (category) filter.category = category
  if (featured) filter.featured = true

  const total = await Event.countDocuments(filter)
  const events = await Event.find(filter)
    .sort({ startDate: 1 })
    .skip((+page - 1) * +limit)
    .limit(+limit)
    .populate('createdBy', 'name')

  res.json({
    success: true,
    data: events,
    pagination: {
      total,
      page: +page,
      pages: Math.ceil(total / +limit),
      limit: +limit,
    },
  })
})

// GET /api/events/:slug — Public: single event
router.get('/:slug', async (req, res) => {
  const event = await Event.findOne({ slug: req.params.slug }).populate('createdBy', 'name')
  if (!event) throw new AppError('Event not found', 404)
  res.json({ success: true, data: event })
})

// POST /api/events — Admin only
router.post('/', protect, authorize('admin'), async (req, res) => {
  const event = await Event.create({ ...req.body, createdBy: req.user.id })
  res.status(201).json({ success: true, data: event })
})

// PATCH /api/events/:id — Admin only
router.patch('/:id', protect, authorize('admin'), async (req, res) => {
  const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })
  if (!event) throw new AppError('Event not found', 404)
  res.json({ success: true, data: event })
})

// DELETE /api/events/:id — Admin only
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  const event = await Event.findById(req.params.id)
  if (!event) throw new AppError('Event not found', 404)
  await event.deleteOne()
  res.json({ success: true, message: 'Event deleted' })
})

export default router
