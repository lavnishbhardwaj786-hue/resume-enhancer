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
  'https://resume-enhancer-gray.vercel.app',
  'http://localhost:5173'
].filter(Boolean) as string[];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization']
}));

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