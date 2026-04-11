import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import mongoose from 'mongoose'
import authRouter from './routes/auth'
import cardRouter from './routes/card'

dotenv.config()

const app = express()
const port = Number(process.env.PORT) || 3000
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/resume-enhancer'

app.use(express.json())

const allowedOrigins = [
  process.env.CLIENT_URL,
  'http://localhost:5173'
].filter(Boolean) as string[];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  credentials: true
}))

app.use('/auth', authRouter)
app.use('/card', cardRouter)

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Initial setup is done'
  })
})

mongoose.connect(mongoUri)
  .then(() => {
    console.log('MongoDB connected')
    app.listen(port, () => {
      console.log(`Server is listening on port ${port}`)
    })
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err)
    process.exit(1)
  })