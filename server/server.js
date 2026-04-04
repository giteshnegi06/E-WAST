import 'express-async-errors'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { rateLimit } from 'express-rate-limit'
import dotenv from 'dotenv'

import { connectDB } from './config/db.js'
import { errorHandler } from './middlewares/errorHandler.js'

// Routes
import authRoutes from './routes/auth.js'
import eventRoutes from './routes/events.js'
import registrationRoutes from './routes/registrations.js'
import paymentRoutes from './routes/payments.js'
import bloodRoutes from './routes/blood.js'
import galleryRoutes from './routes/gallery.js'
import newsRoutes from './routes/news.js'
import volunteerRoutes from './routes/volunteers.js'
import contactRoutes from './routes/contact.js'
import adminRoutes from './routes/admin.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// ── Security middleware
app.use(helmet())
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}))

// ── Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later.' },
})
app.use('/api/', limiter)

// ── Body parsing
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// ── Logging
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
}

// ── Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'online',
    service: 'DJ Nation API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  })
})

// ── API Routes
app.use('/api/auth', authRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/registrations', registrationRoutes)
app.use('/api/payments', paymentRoutes)
app.use('/api/blood', bloodRoutes)
app.use('/api/gallery', galleryRoutes)
app.use('/api/news', newsRoutes)
app.use('/api/volunteers', volunteerRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/admin', adminRoutes)

// ── 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.path} not found` })
})

// ── Error handler (must be last)
app.use(errorHandler)

// ── Start server
const startServer = async () => {
  try {
    await connectDB()
    app.listen(PORT, () => {
      console.log(`\n🚀 DJ Nation API running on port ${PORT}`)
      console.log(`📡 Environment: ${process.env.NODE_ENV || 'development'}`)
      console.log(`🌐 CORS origin: ${process.env.CLIENT_URL || 'http://localhost:3000'}\n`)
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error.message)
    process.exit(1)
  }
}

startServer()
