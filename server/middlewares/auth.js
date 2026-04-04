import jwt from 'jsonwebtoken'
import User from '../models/User.js'

/**
 * protect — verifies JWT and attaches req.user
 */
export const protect = async (req, res, next) => {
  let token

  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1]
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Access denied. No token provided.' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.id).select('-passwordHash')

    if (!user) {
      return res.status(401).json({ success: false, message: 'Token is no longer valid.' })
    }

    if (!user.isActive) {
      return res.status(403).json({ success: false, message: 'Account suspended.' })
    }

    req.user = user
    next()
  } catch (err) {
    const message = err.name === 'TokenExpiredError'
      ? 'Session expired. Please log in again.'
      : 'Invalid token.'
    return res.status(401).json({ success: false, message })
  }
}

/**
 * authorize — role-based access guard
 * Usage: authorize('admin') or authorize('admin', 'volunteer')
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role(s): ${roles.join(', ')}.`,
      })
    }
    next()
  }
}

/**
 * optionalAuth — attaches req.user if token present (non-blocking)
 */
export const optionalAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      req.user = await User.findById(decoded.id).select('-passwordHash')
    }
  } catch (_) {
    // Silent fail — token is optional
  }
  next()
}
