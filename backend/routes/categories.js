import express from 'express'
import Category from '../models/Category.js'
import Lesson from '../models/Lesson.js'
import Question from '../models/Question.js'
import { verifyToken, isAdmin } from '../middleware/auth.js'

const router = express.Router()

// All categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find()
    res.json(categories)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// CREATE - new category (admin only)
router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const { name, emoji, color } = req.body

    if (!name || !emoji || !color) {
      return res.status(400).json({ message: 'All fields are required' })
    }

    const category = await Category.create({ name, emoji, color })
    res.status(201).json(category)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// UPDATE - change a category (admin only)
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { name, emoji, color } = req.body

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name, emoji, color },
      { new: true }
    )

    if (!category) {
      return res.status(404).json({ message: 'Category not found' })
    }

    res.json(category)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// DELETE - remove a category (admin only)
// The lessons and questions of that category will also be deleted
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id)

    if (!category) {
      return res.status(404).json({ message: 'Category not found' })
    }

    await Lesson.deleteMany({ category: req.params.id })
    await Question.deleteMany({ category: req.params.id })

    res.json({ message: 'Category deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

export default router
