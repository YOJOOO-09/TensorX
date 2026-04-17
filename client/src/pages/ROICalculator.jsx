import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import {
  Calculator, TrendingUp, DollarSign, Clock,
  ArrowUpRight, ArrowDownRight, Info, RefreshCw
} from 'lucide-react'
import './ROICalculator.css'

/* ── INR Formatter ── */
const formatINR = (val) => {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)}Cr`
  if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`
  return `₹${val.toLocaleString('en-IN')}`
}

const formatUSD = (val) => `$${val.toLocaleString()}`

/* ── ROI Calculation Engine ── */
function calculateROI(params) {
  const {
    tuitionPerYear, livingPerMonth, programMonths, loanAmount,
    interestRate, scholarshipPerYear, currentSalaryINR,
    expectedSalaryINR, moratoriumMonths, loanTenureYears
  } = params

  const years = programMonths / 12
  const totalTuition = tuitionPerYear * years
  const totalLiving = livingPerMonth * programMonths
  const totalScholarship = scholarshipPerYear * years
  const totalCost = totalTuition + totalLiving - totalScholarship

  // Loan calculations
  const monthlyRate = interestRate / 100 / 12
  const totalLoanMonths = loanTenureYears * 12
  const emi = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalLoanMonths)
    / (Math.pow(1 + monthlyRate, totalLoanMonths) - 1)
  const totalRepayment = emi * totalLoanMonths
  const totalInterest = totalRepayment - loanAmount

  // Moratorium interest accrual
  const moratoriumInterest = loanAmount * monthlyRate * moratoriumMonths

  // Counterfactual earnings (what you'd earn staying in India)
  const counterfactualTotal = currentSalaryINR * years

  // Break-even calculation
  const annualDelta = expectedSalaryINR - currentSalaryINR
  const breakEvenYears = annualDelta > 0 ? (totalCost + totalInterest) / annualDelta : Infinity

  // 10-year projection
  const projectionYears = 10
  const withDegreeData = []
  const withoutDegreeData = []
  let cumWith = -totalCost
  let cumWithout = 0
  const salaryGrowthRate = 0.06 // 6% annual

  for (let yr = 0; yr <= projectionYears; yr++) {
    if (yr <= years) {
      cumWith -= (yr === 0 ? 0 : livingPerMonth * 12)
      cumWithout += currentSalaryINR * Math.pow(1 + salaryGrowthRate, yr)
    } else {
      cumWith += expectedSalaryINR * Math.pow(1 + salaryGrowthRate, yr - years) - (emi * 12)
      cumWithout += currentSalaryINR * Math.pow(1 + salaryGrowthRate, yr)
    }
    withDegreeData.push({ year: yr, value: Math.round(cumWith) })
    withoutDegreeData.push({ year: yr, value: Math.round(cumWithout) })
  }

  // Combine for chart
  const chartData = withDegreeData.map((d, i) => ({
    year: `Year ${d.year}`,
    'With Degree': d.value,
    'Without Degree': withoutDegreeData[i].value,
  }))

  // EMI breakdown
  const emiData = []
  let balance = loanAmount
  for (let m = 1; m <= Math.min(totalLoanMonths, 120); m++) {
    const interestPart = balance * monthlyRate
    const principalPart = emi - interestPart
    balance -= principalPart
    if (m % 12 === 0) {
      emiData.push({
        year: `Y${m / 12}`,
        Principal: Math.round(principalPart * 12),
        Interest: Math.round(interestPart * 12),
      })
    }
  }

  // Long-term ROI
  const lifetimeEarningDelta = (expectedSalaryINR - currentSalaryINR) * (30 - years) // 30-year career
  const roiPercent = ((lifetimeEarningDelta - totalCost - totalInterest) / (totalCost + totalInterest)) * 100

  return {
    totalCost, totalInterest, totalRepayment, emi,
    moratoriumInterest, counterfactualTotal, breakEvenYears,
    roiPercent, chartData, emiData, annualDelta,
  }
}

export default function ROICalculator() {
  const [params, setParams] = useState({
    tuitionPerYear: 3500000,     // ₹35L
    livingPerMonth: 120000,       // ₹1.2L/month
    programMonths: 24,
    loanAmount: 4000000,          // ₹40L
    interestRate: 10.5,
    scholarshipPerYear: 200000,   // ₹2L
    currentSalaryINR: 600000,     // ₹6L/yr
    expectedSalaryINR: 2500000,   // ₹25L/yr
    moratoriumMonths: 6,
    loanTenureYears: 10,
  })

  const updateParam = (key, value) => setParams(prev => ({ ...prev, [key]: value }))

  const results = useMemo(() => calculateROI(params), [params])

  return (
    <div className="roi-page">
      <div className="container">
        <div className="roi-page__header">
          <span className="eyebrow">ROI Calculator</span>
          <h1 className="h2" style={{ marginTop: 12 }}>
            Is your degree worth the investment?
          </h1>
          <p className="body-lg text-muted" style={{ marginTop: 8, maxWidth: 600 }}>
            Model the true financial return of your education. Factor in loans, lost earnings, and career growth.
          </p>
        </div>

        <div className="roi-layout">
          {/* ── Input Panel ── */}
          <div className="roi-inputs card">
            <h3 className="h4" style={{ marginBottom: 24 }}>Financial Parameters</h3>

            <div className="input-group">
              <label className="input-label">Annual Tuition</label>
              <input type="range" className="range-slider" min="100000" max="8000000" step="50000"
                value={params.tuitionPerYear} onChange={(e) => updateParam('tuitionPerYear', +e.target.value)} />
              <div className="flex-between">
                <span className="caption">₹1L</span>
                <span className="body" style={{ fontWeight: 600 }}>{formatINR(params.tuitionPerYear)}</span>
                <span className="caption">₹80L</span>
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Monthly Living Expenses</label>
              <input type="range" className="range-slider" min="30000" max="300000" step="5000"
                value={params.livingPerMonth} onChange={(e) => updateParam('livingPerMonth', +e.target.value)} />
              <div className="flex-between">
                <span className="caption">₹30K</span>
                <span className="body" style={{ fontWeight: 600 }}>{formatINR(params.livingPerMonth)}</span>
                <span className="caption">₹3L</span>
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Program Duration (months)</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {[12, 18, 24, 36].map(m => (
                  <button key={m} className={`chip ${params.programMonths === m ? 'active' : ''}`}
                    onClick={() => updateParam('programMonths', m)}>
                    {m} mo
                  </button>
                ))}
              </div>
            </div>

            <div className="divider" style={{ margin: '16px 0' }} />

            <div className="input-group">
              <label className="input-label">Loan Amount</label>
              <input type="range" className="range-slider" min="500000" max="10000000" step="100000"
                value={params.loanAmount} onChange={(e) => updateParam('loanAmount', +e.target.value)} />
              <div className="flex-between">
                <span className="caption">₹5L</span>
                <span className="body" style={{ fontWeight: 600 }}>{formatINR(params.loanAmount)}</span>
                <span className="caption">₹1Cr</span>
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Interest Rate (%)</label>
              <input type="range" className="range-slider" min="7" max="15" step="0.25"
                value={params.interestRate} onChange={(e) => updateParam('interestRate', +e.target.value)} />
              <div className="flex-between">
                <span className="caption">7%</span>
                <span className="body" style={{ fontWeight: 600 }}>{params.interestRate.toFixed(2)}%</span>
                <span className="caption">15%</span>
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Annual Scholarship</label>
              <input type="range" className="range-slider" min="0" max="2000000" step="50000"
                value={params.scholarshipPerYear} onChange={(e) => updateParam('scholarshipPerYear', +e.target.value)} />
              <div className="flex-between">
                <span className="caption">₹0</span>
                <span className="body" style={{ fontWeight: 600 }}>{formatINR(params.scholarshipPerYear)}</span>
                <span className="caption">₹20L</span>
              </div>
            </div>

            <div className="divider" style={{ margin: '16px 0' }} />

            <div className="input-group">
              <label className="input-label">Current Annual Salary (India)</label>
              <input type="range" className="range-slider" min="200000" max="3000000" step="50000"
                value={params.currentSalaryINR} onChange={(e) => updateParam('currentSalaryINR', +e.target.value)} />
              <div className="flex-between">
                <span className="caption">₹2L</span>
                <span className="body" style={{ fontWeight: 600 }}>{formatINR(params.currentSalaryINR)}</span>
                <span className="caption">₹30L</span>
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Expected Post-Grad Annual Salary</label>
              <input type="range" className="range-slider" min="500000" max="8000000" step="100000"
                value={params.expectedSalaryINR} onChange={(e) => updateParam('expectedSalaryINR', +e.target.value)} />
              <div className="flex-between">
                <span className="caption">₹5L</span>
                <span className="body" style={{ fontWeight: 600 }}>{formatINR(params.expectedSalaryINR)}</span>
                <span className="caption">₹80L</span>
              </div>
            </div>
          </div>

          {/* ── Results Panel ── */}
          <div className="roi-results">
            {/* Key Metrics */}
            <div className="metrics-grid">
              <motion.div className="metric-card card-stat" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                <Clock size={20} className="text-orange" />
                <div className="stat-value" style={{ fontSize: 32 }}>
                  {results.breakEvenYears === Infinity ? '∞' : `${results.breakEvenYears.toFixed(1)}yr`}
                </div>
                <div className="stat-label">Break-Even Timeline</div>
              </motion.div>

              <motion.div className="metric-card card-stat" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <TrendingUp size={20} style={{ color: results.roiPercent > 0 ? 'var(--success-green)' : 'var(--error-red)' }} />
                <div className="stat-value" style={{ fontSize: 32, color: results.roiPercent > 0 ? 'var(--success-green)' : 'var(--error-red)' }}>
                  {results.roiPercent > 0 ? '+' : ''}{results.roiPercent.toFixed(0)}%
                </div>
                <div className="stat-label">Lifetime ROI</div>
              </motion.div>

              <motion.div className="metric-card card-stat" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <DollarSign size={20} className="text-orange" />
                <div className="stat-value" style={{ fontSize: 32 }}>
                  {formatINR(Math.round(results.emi))}
                </div>
                <div className="stat-label">Monthly EMI</div>
              </motion.div>

              <motion.div className="metric-card card-stat" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <Calculator size={20} className="text-orange" />
                <div className="stat-value" style={{ fontSize: 32 }}>
                  {formatINR(results.totalCost)}
                </div>
                <div className="stat-label">Total Education Cost</div>
              </motion.div>
            </div>

            {/* Earnings Comparison Chart */}
            <div className="chart-card card" style={{ marginTop: 24 }}>
              <h4 className="h4">10-Year Cumulative Earnings Comparison</h4>
              <p className="caption" style={{ marginTop: 4, marginBottom: 24 }}>
                With degree vs. without degree (6% annual salary growth assumed)
              </p>
              <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={results.chartData}>
                  <defs>
                    <linearGradient id="gradWith" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#CF4500" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#CF4500" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradWithout" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#696969" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#696969" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8E2DA" />
                  <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#696969' }} />
                  <YAxis tickFormatter={(v) => formatINR(v)} tick={{ fontSize: 11, fill: '#696969' }} />
                  <Tooltip formatter={(v) => formatINR(v)} contentStyle={{ borderRadius: 20, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }} />
                  <Legend />
                  <Area type="monotone" dataKey="With Degree" stroke="#CF4500" strokeWidth={2.5} fill="url(#gradWith)" />
                  <Area type="monotone" dataKey="Without Degree" stroke="#696969" strokeWidth={1.5} fill="url(#gradWithout)" strokeDasharray="5 3" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* EMI Breakdown Chart */}
            <div className="chart-card card" style={{ marginTop: 24 }}>
              <h4 className="h4">Annual Loan Repayment Breakdown</h4>
              <p className="caption" style={{ marginTop: 4, marginBottom: 24 }}>
                Principal vs. interest component per year
              </p>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={results.emiData} barGap={2}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8E2DA" />
                  <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#696969' }} />
                  <YAxis tickFormatter={(v) => formatINR(v)} tick={{ fontSize: 11, fill: '#696969' }} />
                  <Tooltip formatter={(v) => formatINR(v)} contentStyle={{ borderRadius: 20, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }} />
                  <Legend />
                  <Bar dataKey="Principal" fill="#141413" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Interest" fill="#F37338" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Summary */}
            <div className="roi-summary card" style={{ marginTop: 24 }}>
              <h4 className="h4" style={{ marginBottom: 16 }}>Financial Summary</h4>
              <div className="summary-grid">
                <div className="summary-row">
                  <span className="body-sm text-muted">Total Tuition</span>
                  <span className="body-sm" style={{ fontWeight: 600 }}>{formatINR(params.tuitionPerYear * params.programMonths / 12)}</span>
                </div>
                <div className="summary-row">
                  <span className="body-sm text-muted">Total Living Expenses</span>
                  <span className="body-sm" style={{ fontWeight: 600 }}>{formatINR(params.livingPerMonth * params.programMonths)}</span>
                </div>
                <div className="summary-row">
                  <span className="body-sm text-muted">Scholarships</span>
                  <span className="body-sm text-success" style={{ fontWeight: 600 }}>-{formatINR(params.scholarshipPerYear * params.programMonths / 12)}</span>
                </div>
                <div className="divider" style={{ margin: '8px 0' }} />
                <div className="summary-row">
                  <span className="body-sm text-muted">Net Education Cost</span>
                  <span className="body" style={{ fontWeight: 700 }}>{formatINR(results.totalCost)}</span>
                </div>
                <div className="summary-row">
                  <span className="body-sm text-muted">Total Loan Interest</span>
                  <span className="body-sm text-error" style={{ fontWeight: 600 }}>{formatINR(Math.round(results.totalInterest))}</span>
                </div>
                <div className="summary-row">
                  <span className="body-sm text-muted">Total Repayment</span>
                  <span className="body" style={{ fontWeight: 700 }}>{formatINR(Math.round(results.totalRepayment))}</span>
                </div>
                <div className="summary-row">
                  <span className="body-sm text-muted">Foregone Earnings</span>
                  <span className="body-sm" style={{ fontWeight: 600 }}>{formatINR(Math.round(results.counterfactualTotal))}</span>
                </div>
                <div className="divider" style={{ margin: '8px 0' }} />
                <div className="summary-row">
                  <span className="body-sm text-muted">Annual Salary Premium</span>
                  <span className="body text-success" style={{ fontWeight: 700 }}>
                    +{formatINR(results.annualDelta)}/yr
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
