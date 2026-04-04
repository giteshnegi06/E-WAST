import express from 'express'
import { protect, authorize } from '../middlewares/auth.js'
import Registration from '../models/Registration.js'
import Payment from '../models/Payment.js'
import BloodDonor from '../models/BloodDonor.js'
import Event from '../models/Event.js'
import User from '../models/User.js'
import Contact from '../models/Contact.js'

const router = express.Router()

// All admin routes require authentication + admin role
router.use(protect, authorize('admin'))

// ─── DASHBOARD ──────────────────────────────────────────────────────────────
// GET /api/admin/dashboard — Analytics overview
router.get('/dashboard', async (req, res) => {
  const [
    totalRegistrations,
    totalRevenue,
    totalDonors,
    totalEvents,
    totalUsers,
    totalContacts,
    pendingRegistrations,
    newContacts,
  ] = await Promise.all([
    Registration.countDocuments(),
    Payment.aggregate([
      { $match: { status: 'paid' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]),
    BloodDonor.countDocuments({ isActive: true }),
    Event.countDocuments(),
    User.countDocuments(),
    Contact.countDocuments(),
    Registration.countDocuments({ status: 'pending_approval' }),
    Contact.countDocuments({ status: 'new' }),
  ])

  // Revenue last 7 days
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  const revenueChart = await Payment.aggregate([
    { $match: { status: 'paid', paidAt: { $gte: sevenDaysAgo } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$paidAt' } },
        amount: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ])

  // Registrations by status
  const regByStatus = await Registration.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ])

  const recentRegistrations = await Registration.find()
    .populate('event', 'title category')
    .populate('user', 'name email')
    .sort({ createdAt: -1 })
    .limit(8)

  const recentContacts = await Contact.find()
    .sort({ createdAt: -1 })
    .limit(5)

  res.json({
    success: true,
    data: {
      kpis: {
        totalRegistrations,
        totalRevenue: (totalRevenue[0]?.total || 0) / 100,
        totalDonors,
        totalEvents,
        totalUsers,
        totalContacts,
        pendingRegistrations,
        newContacts,
      },
      revenueChart: revenueChart.map((d) => ({
        date: d._id,
        amount: d.amount / 100,
        count: d.count,
      })),
      regByStatus,
      recentRegistrations,
      recentContacts,
    },
  })
})

// ─── USERS ───────────────────────────────────────────────────────────────────
// GET /api/admin/users
router.get('/users', async (req, res) => {
  const { role, search, page = 1, limit = 20 } = req.query
  const filter = {}
  if (role) filter.role = role
  if (search) {
    filter.$or = [
      { name: new RegExp(search, 'i') },
      { email: new RegExp(search, 'i') },
    ]
  }
  const total = await User.countDocuments(filter)
  const users = await User.find(filter)
    .sort({ createdAt: -1 })
    .skip((+page - 1) * +limit)
    .limit(+limit)
  res.json({ success: true, data: users, total, page: +page })
})

// PATCH /api/admin/users/:id
router.patch('/users/:id', async (req, res) => {
  const { role, isActive } = req.body
  const update = {}
  if (role !== undefined) update.role = role
  if (isActive !== undefined) update.isActive = isActive
  const user = await User.findByIdAndUpdate(req.params.id, update, { new: true })
  if (!user) return res.status(404).json({ success: false, message: 'User not found' })
  res.json({ success: true, data: user })
})

// DELETE /api/admin/users/:id
router.delete('/users/:id', async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id)
  if (!user) return res.status(404).json({ success: false, message: 'User not found' })
  res.json({ success: true, message: 'User deleted' })
})

// ─── REGISTRATIONS ───────────────────────────────────────────────────────────
// GET /api/admin/registrations
router.get('/registrations', async (req, res) => {
  const { eventId, status, search, page = 1, limit = 20 } = req.query
  const filter = {}
  if (eventId) filter.event = eventId
  if (status) filter.status = status
  if (search) {
    filter.$or = [
      { captainName: new RegExp(search, 'i') },
      { teamName: new RegExp(search, 'i') },
      { uniqueId: new RegExp(search, 'i') },
    ]
  }
  const total = await Registration.countDocuments(filter)
  const registrations = await Registration.find(filter)
    .populate('event', 'title category startDate')
    .populate('user', 'name email phone')
    .sort({ createdAt: -1 })
    .skip((+page - 1) * +limit)
    .limit(+limit)
  res.json({ success: true, data: registrations, total, page: +page })
})

// PATCH /api/admin/registrations/:id/status
router.patch('/registrations/:id/status', async (req, res) => {
  const { status, adminNote } = req.body
  const reg = await Registration.findByIdAndUpdate(
    req.params.id,
    { status, adminNote: adminNote || '' },
    { new: true, runValidators: true }
  ).populate('event', 'title').populate('user', 'name email')
  if (!reg) return res.status(404).json({ success: false, message: 'Registration not found' })
  res.json({ success: true, data: reg })
})

// DELETE /api/admin/registrations/:id
router.delete('/registrations/:id', async (req, res) => {
  const reg = await Registration.findByIdAndDelete(req.params.id)
  if (!reg) return res.status(404).json({ success: false, message: 'Registration not found' })
  res.json({ success: true, message: 'Registration deleted' })
})

// ─── EVENTS ──────────────────────────────────────────────────────────────────
// GET /api/admin/events
router.get('/events', async (req, res) => {
  const { status, search, page = 1, limit = 20 } = req.query
  const filter = {}
  if (status) filter.status = status
  if (search) filter.title = new RegExp(search, 'i')
  const total = await Event.countDocuments(filter)
  const events = await Event.find(filter)
    .populate('createdBy', 'name')
    .sort({ createdAt: -1 })
    .skip((+page - 1) * +limit)
    .limit(+limit)
  res.json({ success: true, data: events, total, page: +page })
})

// POST /api/admin/events
router.post('/events', async (req, res) => {
  const event = await Event.create({ ...req.body, createdBy: req.user.id })
  res.status(201).json({ success: true, data: event })
})

// PATCH /api/admin/events/:id
router.patch('/events/:id', async (req, res) => {
  const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })
  if (!event) return res.status(404).json({ success: false, message: 'Event not found' })
  res.json({ success: true, data: event })
})

// DELETE /api/admin/events/:id
router.delete('/events/:id', async (req, res) => {
  const event = await Event.findByIdAndDelete(req.params.id)
  if (!event) return res.status(404).json({ success: false, message: 'Event not found' })
  res.json({ success: true, message: 'Event deleted' })
})

// ─── BLOOD DONORS ─────────────────────────────────────────────────────────────
// GET /api/admin/blood
router.get('/blood', async (req, res) => {
  const { bloodGroup, city, search, isActive, isVerified, page = 1, limit = 20 } = req.query
  const filter = {}
  if (bloodGroup) filter.bloodGroup = bloodGroup
  if (city) filter.city = new RegExp(city, 'i')
  if (isActive !== undefined) filter.isActive = isActive === 'true'
  if (isVerified !== undefined) filter.isVerified = isVerified === 'true'
  if (search) {
    filter.$or = [
      { name: new RegExp(search, 'i') },
      { phone: new RegExp(search, 'i') },
      { city: new RegExp(search, 'i') },
    ]
  }
  const total = await BloodDonor.countDocuments(filter)
  const donors = await BloodDonor.find(filter)
    .populate('user', 'name email')
    .sort({ createdAt: -1 })
    .skip((+page - 1) * +limit)
    .limit(+limit)
  res.json({ success: true, data: donors, total, page: +page })
})

// PATCH /api/admin/blood/:id
router.patch('/blood/:id', async (req, res) => {
  const { isActive, isVerified, isAvailable, adminNote } = req.body
  const update = {}
  if (isActive !== undefined) update.isActive = isActive
  if (isVerified !== undefined) update.isVerified = isVerified
  if (isAvailable !== undefined) update.isAvailable = isAvailable
  if (adminNote !== undefined) update.adminNote = adminNote
  const donor = await BloodDonor.findByIdAndUpdate(req.params.id, update, { new: true })
  if (!donor) return res.status(404).json({ success: false, message: 'Donor not found' })
  res.json({ success: true, data: donor })
})

// DELETE /api/admin/blood/:id
router.delete('/blood/:id', async (req, res) => {
  const donor = await BloodDonor.findByIdAndDelete(req.params.id)
  if (!donor) return res.status(404).json({ success: false, message: 'Donor not found' })
  res.json({ success: true, message: 'Donor deleted' })
})

// ─── CONTACTS ────────────────────────────────────────────────────────────────
// GET /api/admin/contacts
router.get('/contacts', async (req, res) => {
  const { status, search, page = 1, limit = 20 } = req.query
  const filter = {}
  if (status) filter.status = status
  if (search) {
    filter.$or = [
      { name: new RegExp(search, 'i') },
      { email: new RegExp(search, 'i') },
    ]
  }
  const total = await Contact.countDocuments(filter)
  const contacts = await Contact.find(filter)
    .sort({ createdAt: -1 })
    .skip((+page - 1) * +limit)
    .limit(+limit)
  res.json({ success: true, data: contacts, total, page: +page })
})

// PATCH /api/admin/contacts/:id
router.patch('/contacts/:id', async (req, res) => {
  const { status, adminNote } = req.body
  const contact = await Contact.findByIdAndUpdate(
    req.params.id,
    { status, adminNote },
    { new: true }
  )
  if (!contact) return res.status(404).json({ success: false, message: 'Contact not found' })
  res.json({ success: true, data: contact })
})

// DELETE /api/admin/contacts/:id
router.delete('/contacts/:id', async (req, res) => {
  const contact = await Contact.findByIdAndDelete(req.params.id)
  if (!contact) return res.status(404).json({ success: false, message: 'Contact not found' })
  res.json({ success: true, message: 'Contact deleted' })
})

// ─── PAYMENTS ────────────────────────────────────────────────────────────────
// GET /api/admin/payments
router.get('/payments', async (req, res) => {
  const { status, search, page = 1, limit = 20 } = req.query
  const filter = {}
  if (status) filter.status = status
  if (search) filter.razorpayOrderId = new RegExp(search, 'i')
  const total = await Payment.countDocuments(filter)
  const payments = await Payment.find(filter)
    .populate('user', 'name email')
    .populate('event', 'title')
    .sort({ createdAt: -1 })
    .skip((+page - 1) * +limit)
    .limit(+limit)
  res.json({ success: true, data: payments, total, page: +page })
})

export default router
