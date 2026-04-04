import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from '../models/User.js'
import { connectDB } from '../config/db.js'

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(__dirname, '../.env') })

const logFile = path.join(__dirname, 'seed_log.txt')
const log = (msg) => {
  console.log(msg)
  fs.appendFileSync(logFile, msg + '\n')
}

const seedAdmin = async () => {
  try {
    if (fs.existsSync(logFile)) fs.unlinkSync(logFile)
    log('🚀 Starting seedAdmin script...')
    log(`📁 Environment path: ${path.join(__dirname, '../.env')}`)
    log(`📁 Environment exists: ${fs.existsSync(path.join(__dirname, '../.env'))}`)
    
    await connectDB()
    log('✅ Database connected.')

    const adminEmail = process.env.ADMIN_EMAIL
    const adminPassword = process.env.ADMIN_PASSWORD
    log(`📧 Using admin email: ${adminEmail}`)

    if (!adminEmail || !adminPassword) {
      log('❌ ERROR: ADMIN_EMAIL or ADMIN_PASSWORD is not defined in .env')
      process.exit(1)
    }

    const existingAdmin = await User.findOne({ email: adminEmail.toLowerCase() })

    if (existingAdmin) {
      log('✅ Admin user already exists.')
      // Update role just in case it wasn't admin
      existingAdmin.role = 'admin'
      await existingAdmin.save()
      log('✅ Admin role verified.')
    } else {
      await User.create({
        name: 'DJ Nation Admin',
        email: adminEmail,
        phone: '1234567890',
        passwordHash: adminPassword,
        role: 'admin',
        isVerified: true
      })
      log('🚀 Admin user created successfully!')
      log(`📧 Email: ${adminEmail}`)
    }

    process.exit(0)
  } catch (error) {
    log(`❌ Error seeding admin: ${error.message}`)
    process.exit(1)
  }
}

seedAdmin()
