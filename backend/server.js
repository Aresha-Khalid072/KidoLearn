import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import categoryRoutes from './routes/categories.js'
import lessonRoutes from './routes/lessons.js'
import authRoutes from './routes/auth.js'
import questionRoutes from './routes/questions.js'
import resultRoutes from './routes/results.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/categories', categoryRoutes)
app.use('/api/lessons', lessonRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/questions', questionRoutes)
app.use('/api/results', resultRoutes)

app.get('/', (req, res) => {
  res.send('KidoLearn API is running 🚀')
})

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected ✅')
    app.listen(process.env.PORT, () => {
      console.log('Server running on port ' + process.env.PORT)
    })
  })
  .catch((err) => console.log('DB error:', err.message))