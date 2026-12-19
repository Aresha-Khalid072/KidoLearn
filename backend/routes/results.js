import express from 'express'
import Result from '../models/Result.js'
import { verifyToken } from '../middleware/auth.js'

const router = express.Router()

// Save the quiz score (logged-in user only)
router.post('/', verifyToken, async (req, res) => {
  try {
    // Admin does not take quizzes, so no result for admin
    if (req.user.role === 'admin') {
      return res.status(403).json({ message: 'Admin cannot take quizzes' })
    }

    const { category, score, total } = req.body

    if (!category || score === undefined || !total) {
      return res.status(400).json({ message: 'Category, score and total are required' })
    }
    if (!Number.isInteger(score) || !Number.isInteger(total) || score < 0 || score > total) {
      return res.status(400).json({ message: 'Invalid score' })
    }

    const result = await Result.create({
      user: req.user.id, // this came from the token
      category,
      score,
      total,
    })

    res.status(201).json(result)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// All my own scores (newest first)
router.get('/my', verifyToken, async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      return res.json([])
    }
    const results = await Result.find({ user: req.user.id })
      .populate('category', 'name emoji')
      .sort({ date: -1 })
    res.json(results)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

export default router