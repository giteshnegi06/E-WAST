import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from './models/User.js'

dotenv.config()

const checkAdmin = async () => {
  try {
    const uri = process.env.MONGODB_URI
    await mongoose.connect(uri, { dbName: process.env.DB_NAME || 'djnation' })
    console.log('✅ Connected to MongoDB')

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@djnation.org'
    const user = await User.findOne({ email: adminEmail.toLowerCase() }).select('+passwordHash')

    if (!user) {
      console.log('❌ Admin user NOT FOUND in database.')
    } else {
      console.log('✅ Admin user found!')
      console.log('Name:', user.name)
      console.log('Email:', user.email)
      console.log('Role:', user.role)
      console.log('IsActive:', user.isActive)
      console.log('PasswordHash exists:', !!user.passwordHash)
    }

    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

checkAdmin()
