import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import universityRoutes from './routes/universities.js'
import predictionRoutes from './routes/predictions.js'
import loanRoutes from './routes/loans.js'
import gamificationRoutes from './routes/gamification.js'
import sopRoutes from './routes/sop.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// ── Middleware ──
app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json({ limit: '10mb' }))

// ── Health Check ──
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'EduFin AI Backend',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  })
})

// ── Routes ──
app.use('/api/auth', authRoutes)
app.use('/api/universities', universityRoutes)
app.use('/api/predictions', predictionRoutes)
app.use('/api/loans', loanRoutes)
app.use('/api/gamification', gamificationRoutes)
app.use('/api/sop', sopRoutes)

// ── Global Error Handler ──
app.use((err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`)
  res.status(err.statusCode || 500).json({
    success: false,
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error',
  })
})

// ── 404 Handler ──
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' })
})

// ── Start Server ──
app.listen(PORT, () => {
  console.log(`\n  ⚡ EduFin AI Server running on http://localhost:${PORT}`)
  console.log(`  📊 Health check: http://localhost:${PORT}/api/health`)
  console.log(`  🌐 Mode: ${process.env.NODE_ENV || 'development'}\n`)
})

export default app
