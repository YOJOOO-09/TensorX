import { Router } from 'express'

const router = Router()

// POST /api/predictions/admission — Admission probability prediction
router.post('/admission', (req, res) => {
  const { gre = 310, toefl = 100, cgpa = 8.0, sop = 3, lor = 3, research = false, universityRating = 3 } = req.body

  // Ridge/KNN ensemble simulation
  const greNorm = (gre - 260) / (340 - 260)
  const toeflNorm = (toefl - 80) / (120 - 80)
  const cgpaNorm = (cgpa - 5.0) / (10.0 - 5.0)
  const sopNorm = (sop - 1) / 4
  const lorNorm = (lor - 1) / 4
  const researchBonus = research ? 0.07 : 0

  const raw =
    0.22 * greNorm +
    0.14 * toeflNorm +
    0.32 * cgpaNorm +
    0.10 * sopNorm +
    0.08 * lorNorm +
    researchBonus +
    0.05

  const difficultyFactor = { 1: 0.75, 2: 0.85, 3: 0.95, 4: 1.05, 5: 1.1 }[universityRating] || 1
  const probability = Math.min(0.97, Math.max(0.05, raw * difficultyFactor))

  // Factor importance
  const factors = {
    cgpa: { weight: 0.32, contribution: (cgpaNorm * 0.32 / raw * 100).toFixed(1) + '%' },
    gre: { weight: 0.22, contribution: (greNorm * 0.22 / raw * 100).toFixed(1) + '%' },
    toefl: { weight: 0.14, contribution: (toeflNorm * 0.14 / raw * 100).toFixed(1) + '%' },
    sop: { weight: 0.10, contribution: (sopNorm * 0.10 / raw * 100).toFixed(1) + '%' },
    lor: { weight: 0.08, contribution: (lorNorm * 0.08 / raw * 100).toFixed(1) + '%' },
    research: { weight: 0.07, contribution: (researchBonus / raw * 100).toFixed(1) + '%' },
  }

  res.json({
    success: true,
    data: {
      probability: Math.round(probability * 100),
      confidence_interval: [
        Math.round(Math.max(0.03, probability - 0.05) * 100),
        Math.round(Math.min(0.99, probability + 0.05) * 100),
      ],
      category: probability >= 0.75 ? 'Safe' : probability >= 0.50 ? 'Moderate' : probability >= 0.30 ? 'Reach' : 'Ambitious',
      factors,
      model: 'ensemble_ridge_knn_v1',
    },
  })
})

// POST /api/predictions/roi — ROI calculation
router.post('/roi', (req, res) => {
  const {
    tuitionPerYear = 3500000,
    livingPerMonth = 120000,
    programMonths = 24,
    loanAmount = 4000000,
    interestRate = 10.5,
    scholarshipPerYear = 0,
    currentSalaryINR = 600000,
    expectedSalaryINR = 2500000,
    moratoriumMonths = 6,
    loanTenureYears = 10,
  } = req.body

  const years = programMonths / 12
  const totalTuition = tuitionPerYear * years
  const totalLiving = livingPerMonth * programMonths
  const totalScholarship = scholarshipPerYear * years
  const totalCost = totalTuition + totalLiving - totalScholarship

  // EMI calculation
  const monthlyRate = interestRate / 100 / 12
  const totalLoanMonths = loanTenureYears * 12
  const emi = loanAmount > 0
    ? loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalLoanMonths) / (Math.pow(1 + monthlyRate, totalLoanMonths) - 1)
    : 0
  const totalRepayment = emi * totalLoanMonths
  const totalInterest = totalRepayment - loanAmount
  const moratoriumInterest = loanAmount * monthlyRate * moratoriumMonths

  // Counterfactual
  const counterfactualTotal = currentSalaryINR * years
  const annualDelta = expectedSalaryINR - currentSalaryINR
  const breakEvenYears = annualDelta > 0 ? (totalCost + totalInterest) / annualDelta : null
  const lifetimeEarningDelta = annualDelta * (30 - years)
  const roiPercent = totalCost + totalInterest > 0
    ? ((lifetimeEarningDelta - totalCost - totalInterest) / (totalCost + totalInterest)) * 100
    : 0

  res.json({
    success: true,
    data: {
      totalCost: Math.round(totalCost),
      totalInterest: Math.round(totalInterest),
      totalRepayment: Math.round(totalRepayment),
      emi: Math.round(emi),
      moratoriumInterest: Math.round(moratoriumInterest),
      counterfactualTotal: Math.round(counterfactualTotal),
      breakEvenYears: breakEvenYears ? parseFloat(breakEvenYears.toFixed(1)) : null,
      roiPercent: parseFloat(roiPercent.toFixed(0)),
      annualDelta: Math.round(annualDelta),
    },
  })
})

export default router
