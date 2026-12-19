import 'dotenv/config'
import mongoose from 'mongoose'
import Category from './models/Category.js'
import Lesson from './models/Lesson.js'
import Question from './models/Question.js'
import { categories } from './seedData.js'

await mongoose.connect(process.env.MONGO_URI)

// Do the work for one category at a time
for (const cat of categories) {
  // If the category already exists use it, otherwise create it
  // (this keeps the old category id, so the old scores are safe)
  let category = await Category.findOne({ name: cat.name })
  if (!category) {
    category = await Category.create({ name: cat.name, emoji: cat.emoji, color: cat.color })
  }

  // Clear the old lessons and questions of this category
  await Lesson.deleteMany({ category: category._id })
  await Question.deleteMany({ category: category._id })

  // Add the new lessons
  for (const lesson of cat.lessons) {
    await Lesson.create({
      category: category._id,
      title: lesson.title,
      text: lesson.text,
      emoji: lesson.emoji,
    })
  }

  // Add the new quiz questions
  for (const q of cat.questions) {
    await Question.create({
      category: category._id,
      question: q.question,
      options: q.options,
      answer: q.answer,
    })
  }

  console.log(cat.name + ': ' + cat.lessons.length + ' lessons, ' + cat.questions.length + ' questions ✅')
}

console.log('Data added ✅')
process.exit()
