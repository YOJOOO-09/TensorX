import { Router } from 'express'
import { universityData } from '../data/universities.js'

const router = Router()

// GET /api/universities — List with filters & pagination
router.get('/', (req, res) => {
  let results = [...universityData]
  const { country, field, tier, minRank, maxRank, maxTuition, search, page = 1, limit = 20 } = req.query

  // Filters
  if (country) results = results.filter(u => u.country === country)
  if (field) results = results.filter(u => u.field === field || u.field === 'General')
  if (tier) results = results.filter(u => u.riskTier === tier)
  if (minRank) results = results.filter(u => u.qsRank >= parseInt(minRank))
  if (maxRank) results = results.filter(u => u.qsRank <= parseInt(maxRank))
  if (maxTuition) results = results.filter(u => u.tuitionUSD <= parseInt(maxTuition))
  if (search) {
    const q = search.toLowerCase()
    results = results.filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.city.toLowerCase().includes(q) ||
      u.country.toLowerCase().includes(q)
    )
  }

  // Pagination
  const total = results.length
  const startIdx = (parseInt(page) - 1) * parseInt(limit)
  const paginated = results.slice(startIdx, startIdx + parseInt(limit))

  res.json({
    success: true,
    data: paginated,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
    },
  })
})

// GET /api/universities/:id
router.get('/:id', (req, res) => {
  const uni = universityData.find(u => u.id === parseInt(req.params.id))
  if (!uni) {
    return res.status(404).json({ success: false, error: 'University not found' })
  }
  res.json({ success: true, data: uni })
})

// POST /api/universities/match — AI semantic matching
router.post('/match', (req, res) => {
  const { cgpa = 3.5, field = '', countries = [], budgetPref = 'No Constraint', workVisaImportance = 'high', degree = 'MS' } = req.body

  let results = [...universityData]

  // Score each university
  const scored = results.map(uni => {
    let score = 0

    // Country match
    if (countries.length === 0 || countries.includes(uni.country)) score += 25

    // Field match
    if (!field || uni.field === field || uni.field === 'General') score += 20

    // GPA proximity
    if (cgpa > 0 && uni.avgGPA > 0) {
      const gpaDiff = Math.abs(cgpa - uni.avgGPA)
      score += Math.max(0, 20 - gpaDiff * 20)
    } else {
      score += 10
    }

    // Budget
    if (budgetPref === 'No Constraint') score += 15
    else if (budgetPref === 'Under $10K/yr' && uni.tuitionUSD < 10000) score += 15
    else if (budgetPref === '$10K–$25K/yr' && uni.tuitionUSD < 25000) score += 15
    else if (budgetPref === '$25K–$45K/yr' && uni.tuitionUSD < 45000) score += 15
    else if (budgetPref === '$45K+/yr') score += 15
    else score += 5

    // Work visa importance
    if (workVisaImportance === 'high' && uni.postWorkMonths >= 24) score += 20
    else if (workVisaImportance === 'medium' && uni.postWorkMonths >= 12) score += 15
    else score += 10

    return { ...uni, matchScore: Math.min(Math.round(score), 99) }
  })

  scored.sort((a, b) => b.matchScore - a.matchScore)

  res.json({
    success: true,
    data: scored.slice(0, 20),
    totalMatched: scored.length,
  })
})

export default router
