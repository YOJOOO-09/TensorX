import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const router = Router()

// In-memory user store for MVP (replace with MongoDB in production)
const users = []

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password, education } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Name, email, and password are required' })
    }

    // Check if user exists
    if (users.find(u => u.email === email)) {
      return res.status(409).json({ success: false, error: 'User with this email already exists' })
    }

    // Hash password
    const salt = await bcrypt.genSalt(10)
    const passwordHash = await bcrypt.hash(password, salt)

    const user = {
      id: `user_${Date.now()}`,
      name,
      email,
      phone: phone || '',
      passwordHash,
      education: education || 'undergraduate',
      createdAt: new Date().toISOString(),
      academicProfile: {},
      financialProfile: {},
      shortlistedUniversities: [],
    }

    users.push(user)

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    const { passwordHash: _, ...safeUser } = user

    res.status(201).json({
      success: true,
      token,
      user: safeUser,
    })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required' })
    }

    const user = users.find(u => u.email === email)
    if (!user) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' })
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash)
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' })
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    const { passwordHash: _, ...safeUser } = user

    res.json({ success: true, token, user: safeUser })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

// GET /api/auth/me
router.get('/me', (req, res) => {
  const authHeader = req.headers.authorization
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({ success: false, error: 'No token provided' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = users.find(u => u.id === decoded.id)
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' })
    }
    const { passwordHash: _, ...safeUser } = user
    res.json({ success: true, user: safeUser })
  } catch (err) {
    res.status(403).json({ success: false, error: 'Invalid token' })
  }
})

export default router
