import { Router } from 'express'
import { lenderProfiles } from '../data/lenders.js'

const router = Router()

// POST /api/loans/eligibility — Check loan eligibility
router.post('/eligibility', (req, res) => {
  const {
    universityTier = 'tier2',
    cibilScore = 720,
    coApplicantNMI = 60000,
    loanAmount = 4000000,
    collateralValue = 0,
    cgpa = 3.5,
    testScore = 310, // GRE equivalent
  } = req.body

  // Tier weights
  const tierWeights = { tier1: 1.0, tier2: 0.75, tier3: 0.5 }
  const tierFactor = tierWeights[universityTier] || 0.5

  // CIBIL scoring
  const cibilFactor = cibilScore >= 750 ? 1.0 : cibilScore >= 700 ? 0.85 : cibilScore >= 650 ? 0.6 : 0.3

  // NMI scoring
  const nmiFactor = coApplicantNMI >= 80000 ? 1.0 : coApplicantNMI >= 50000 ? 0.8 : coApplicantNMI >= 30000 ? 0.5 : 0.2

  // Collateral
  const loanToValue = collateralValue > 0 ? loanAmount / collateralValue : Infinity
  const collateralFactor = loanToValue <= 1.5 ? 1.0 : loanToValue <= 3 ? 0.7 : 0.3

  // Academic
  const academicFactor = cgpa >= 3.7 ? 1.0 : cgpa >= 3.3 ? 0.85 : cgpa >= 3.0 ? 0.7 : 0.5

  // Overall score
  const eligibilityScore = (
    tierFactor * 0.30 +
    cibilFactor * 0.25 +
    nmiFactor * 0.20 +
    (collateralValue > 0 ? collateralFactor * 0.15 : 0.075) +
    academicFactor * 0.10
  )

  // Max loan estimation
  let maxUnsecured, maxSecured
  if (universityTier === 'tier1') {
    maxUnsecured = Math.min(10000000, loanAmount * eligibilityScore * 1.5)
    maxSecured = Math.min(20000000, collateralValue * 1.5)
  } else if (universityTier === 'tier2') {
    maxUnsecured = Math.min(7500000, loanAmount * eligibilityScore * 1.2)
    maxSecured = Math.min(15000000, collateralValue * 1.3)
  } else {
    maxUnsecured = Math.min(5000000, loanAmount * eligibilityScore)
    maxSecured = Math.min(10000000, collateralValue * 1.0)
  }

  const needsCollateral = loanAmount > maxUnsecured && collateralValue === 0

  res.json({
    success: true,
    data: {
      eligibilityScore: parseFloat((eligibilityScore * 100).toFixed(1)),
      universityTier,
      maxUnsecuredLoan: Math.round(maxUnsecured),
      maxSecuredLoan: collateralValue > 0 ? Math.round(maxSecured) : null,
      needsCollateral,
      estimatedInterestRange: {
        min: universityTier === 'tier1' ? 8.5 : universityTier === 'tier2' ? 9.5 : 11.0,
        max: universityTier === 'tier1' ? 10.5 : universityTier === 'tier2' ? 12.0 : 14.0,
      },
      factors: {
        universityTier: { score: tierFactor, weight: '30%' },
        cibilScore: { score: cibilFactor, weight: '25%' },
        coApplicantIncome: { score: nmiFactor, weight: '20%' },
        collateral: { score: collateralValue > 0 ? collateralFactor : 'N/A', weight: '15%' },
        academic: { score: academicFactor, weight: '10%' },
      },
      preApprovalEligible: eligibilityScore >= 0.7 && cibilScore >= 700 && coApplicantNMI >= 50000,
    },
  })
})

// POST /api/loans/get-offers — Simulate lender bidding
router.post('/get-offers', (req, res) => {
  const { universityTier = 'tier2', cibilScore = 720, loanAmount = 4000000 } = req.body

  const offers = lenderProfiles
    .filter(lender => {
      if (universityTier === 'tier3' && !lender.acceptsTier3) return false
      if (loanAmount > lender.maxLoanAmount) return false
      return true
    })
    .map(lender => {
      // Calculate personalized rate
      let rate = lender.baseRate
      if (cibilScore >= 750) rate -= 0.3
      else if (cibilScore < 650) rate += 1.5
      if (universityTier === 'tier1') rate -= 0.5
      else if (universityTier === 'tier3') rate += 1.0

      rate = Math.max(lender.baseRate - 1, Math.min(lender.baseRate + 2, rate))

      return {
        lenderId: lender.id,
        lenderName: lender.name,
        lenderType: lender.type,
        offerDetails: {
          maxAmount: Math.min(lender.maxLoanAmount, loanAmount * 1.2),
          interestRate: parseFloat(rate.toFixed(2)),
          tenure: lender.maxTenure,
          moratoriumPeriod: lender.moratoriumMonths,
          processingFee: lender.processingFee,
          collateralRequired: universityTier === 'tier3' || loanAmount > lender.unsecuredLimit,
          prePaymentPenalty: lender.prePaymentPenalty,
        },
        status: 'approved',
        expiresAt: new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString(),
      }
    })
    .sort((a, b) => a.offerDetails.interestRate - b.offerDetails.interestRate)

  res.json({
    success: true,
    data: offers,
    totalLenders: offers.length,
    bestRate: offers.length > 0 ? offers[0].offerDetails.interestRate : null,
    estimatedProcessingTime: '48-72 hours',
  })
})

// GET /api/loans/offers/:userId
router.get('/offers/:userId', (req, res) => {
  res.json({
    success: true,
    data: [],
    message: 'No active offers. Submit your profile to receive lender bids.',
  })
})

// POST /api/loans/accept/:offerId
router.post('/accept/:offerId', (req, res) => {
  res.json({
    success: true,
    message: 'Offer accepted! Our team will initiate the documentation process.',
    nextSteps: [
      'Upload identity documents (Aadhaar, PAN)',
      'Upload admission letter and fee structure',
      'Co-applicant KYC verification',
      'Loan agreement review and e-sign',
    ],
  })
})

export default router
