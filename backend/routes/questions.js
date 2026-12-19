import express from 'express'
import Question from '../models/Question.js'
import { verifyToken, isAdmin } from '../middleware/auth.js'

const router = express.Router()

// All questions (for the admin panel)
router.get('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const questions = await Question.find().populate('category', 'name')
    res.json(questions)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Questions of one category
router.get('/category/:categoryId', async (req, res) => {
  try {
    const questions = await Question.find({ category: req.params.categoryId })
    res.json(questions)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// CREATE - new question (admin only)
router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const { category, question, options, answer } = req.body

    if (!category || !question || !options || !answer) {
      return res.status(400).json({ message: 'All fields are required' })
    }
    if (options.length < 2) {
      return res.status(400).json({ message: 'At least 2 options are required' })
    }
    if (!options.includes(answer)) {
      return res.status(400).json({ message: 'Answer must be one of the options' })
    }

    const newQuestion = await Question.create({ category, question, options, answer })
    res.status(201).json(newQuestion)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// UPDATE - change a question (admin only)
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { category, question, options, answer } = req.body

    if (!options || !options.includes(answer)) {
      return res.status(400).json({ message: 'Answer must be one of the options' })
    }

    const updated = await Question.findByIdAndUpdate(
      req.params.id,
      { category, question, options, answer },
      { new: true }
    )

    if (!updated) {
      return res.status(404).json({ message: 'Question not found' })
    }

    res.json(updated)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// DELETE - remove a question (admin only)
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const deleted = await Question.findByIdAndDelete(req.params.id)

    if (!deleted) {
      return res.status(404).json({ message: 'Question not found' })
    }

    res.json({ message: 'Question deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

export default router
