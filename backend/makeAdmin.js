// This file makes a user an admin (or removes admin from a user).
// First the person must signup on the website, then run:
//   node makeAdmin.js their@email.com          -> makes them an admin
//   node makeAdmin.js their@email.com user     -> makes them a normal user again
import 'dotenv/config'
import mongoose from 'mongoose'
import User from './models/User.js'

const email = process.argv[2]

// If the second word is "user", remove admin. Otherwise make admin.
const role = process.argv[3] === 'user' ? 'user' : 'admin'

if (!email) {
  console.log('Email is required. Example: node makeAdmin.js their@email.com')
  process.exit()
}

await mongoose.connect(process.env.MONGO_URI)

const user = await User.findOneAndUpdate({ email }, { role: role }, { new: true })

if (user) {
  console.log(user.name + ' is now: ' + role + ' ✅')
} else {
  console.log('Email not found, please signup first ❌')
}

process.exit()
