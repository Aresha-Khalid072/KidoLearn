import express from 'express'
import Lesson from '../models/Lesson.js'
import { verifyToken, isAdmin } from '../middleware/auth.js'

const router = express.Router()

// All lessons (the category name comes along too)
router.get('/', async (req, res) => {
  try {
    const lessons = await Lesson.find().populate('category', 'name')
    res.json(lessons)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Lessons of one category
router.get('/category/:categoryId', async (req, res) => {
  try {
    const lessons = await Lesson.find({ category: req.params.categoryId })
    res.json(lessons)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// CREATE - new lesson (admin only)
router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const { category, title, text, emoji } = req.body

    if (!category || !title || !text || !emoji) {
      return res.status(400).json({ message: 'All fields are required' })
    }

    const lesson = await Lesson.create({ category, title, text, emoji })
    res.status(201).json(lesson)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// UPDATE - change a lesson (admin only)
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { category, title, text, emoji } = req.body

    // { new: true } means: return the new data after the update
    const lesson = await Lesson.findByIdAndUpdate(
      req.params.id,
      { category, title, text, emoji },
      { new: true }
    )

    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' })
    }

    res.json(lesson)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// DELETE - remove a lesson (admin only)
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const lesson = await Lesson.findByIdAndDelete(req.params.id)

    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' })
    }

    res.json({ message: 'Lesson deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

export default router
