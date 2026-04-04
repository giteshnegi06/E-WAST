import express from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { protect } from '../middlewares/auth.js'
import { AppError } from '../middlewares/errorHandler.js'

const router = express.Router()

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })

const sendTokenResponse = (user, statusCode, res) => {
  const token = signToken(user._id)
  res.status(statusCode).json({
    success: true,
    token,
    user,
  })
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { name, email, phone, password } = req.body

  if (!name || !email || !phone || !password) {
    throw new AppError('All fields are required', 400)
  }

  if (password.length < 8) {
    throw new AppError('Password must be at least 8 characters', 400)
  }

  const existing = await User.findOne({ email: email.toLowerCase() })
  if (existing) throw new AppError('Email already registered', 409)

  const user = await User.create({
    name,
    email,
    phone,
    passwordHash: password, // pre-save hook hashes it
  })

  sendTokenResponse(user, 201, res)
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) throw new AppError('Email and password are required', 400)

  const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash')
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password', 401)
  }

  if (!user.isActive) throw new AppError('Account suspended. Contact support.', 403)

  user.lastLogin = new Date()
  await user.save({ validateBeforeSave: false })

  sendTokenResponse(user, 200, res)
})

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  res.json({ success: true, user: req.user })
})

// PATCH /api/auth/change-password
router.patch('/change-password', protect, async (req, res) => {
  const { currentPassword, newPassword } = req.body

  if (!currentPassword || !newPassword) throw new AppError('Both passwords are required', 400)
  if (newPassword.length < 8) throw new AppError('New password must be at least 8 characters', 400)

  const user = await User.findById(req.user.id).select('+passwordHash')
  if (!(await user.comparePassword(currentPassword))) {
    throw new AppError('Current password is incorrect', 401)
  }

  user.passwordHash = newPassword
  await user.save()

  res.json({ success: true, message: 'Password updated successfully' })
})

export default router
