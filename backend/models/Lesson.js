import mongoose from 'mongoose'

const lessonSchema = new mongoose.Schema({
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  title: { type: String, required: true },
  text: { type: String, required: true },
  emoji: { type: String, required: true },
})

export default mongoose.model('Lesson', lessonSchema)