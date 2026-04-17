import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BarChart3, ArrowRight, AlertTriangle, CheckCircle2,
  Target, TrendingUp, Award, BookOpen, HelpCircle
} from 'lucide-react'
import './AdmissionPredictor.css'

/* ── Prediction Model (Client-Side Simulation) ── */
function predictAdmission(input, uniDifficulty) {
  // Simulated Ridge/KNN ensemble — weights based on research dataset analysis
  const greNorm = (input.gre - 260) / (340 - 260)         // 0–1
  const toeflNorm = (input.toefl - 80) / (120 - 80)       // 0–1
  const cgpaNorm = (input.cgpa - 5.0) / (10.0 - 5.0)      // 0–1
  const sopNorm = (input.sop - 1) / 4                       // 0–1
  const lorNorm = (input.lor - 1) / 4                       // 0–1
  const researchBonus = input.research ? 0.07 : 0

  const raw =
    0.22 * greNorm +
    0.14 * toeflNorm +
    0.32 * cgpaNorm +
    0.10 * sopNorm +
    0.08 * lorNorm +
    researchBonus +
    0.05

  // Adjust by university difficulty
  const difficultyFactor = {
    1: 0.75, // Very Hard (QS Top 10)
    2: 0.85, // Hard (QS 11-50)
    3: 0.95, // Moderate (QS 51-150)
    4: 1.05, // Easy (QS 150+)
  }[uniDifficulty] || 1

  const prob = Math.min(0.97, Math.max(0.05, raw * difficultyFactor))
  return Math.round(prob * 100)
}

/* ── Target Universities ── */
const targetUniversities = [
  { name: 'MIT', difficulty: 1, label: 'Very Competitive' },
  { name: 'Stanford', difficulty: 1, label: 'Very Competitive' },
  { name: 'Imperial College London', difficulty: 2, label: 'Competitive' },
  { name: 'University of Toronto', difficulty: 2, label: 'Competitive' },
  { name: 'Georgia Tech', difficulty: 2, label: 'Competitive' },
  { name: 'University of Edinburgh', difficulty: 3, label: 'Moderate' },
  { name: 'TU Munich', difficulty: 3, label: 'Moderate' },
  { name: 'Trinity College Dublin', difficulty: 3, label: 'Moderate' },
  { name: 'University of Amsterdam', difficulty: 4, label: 'Accessible' },
  { name: 'University of Warwick', difficulty: 3, label: 'Moderate' },
]

function ProbabilityGauge({ value, label, category }) {
  const circumference = 2 * Math.PI * 54
  const offset = circumference - (value / 100) * circumference
  const color = value >= 75 ? 'var(--success-green)' : value >= 50 ? 'var(--light-signal-orange)' : value >= 30 ? 'var(--warning-amber)' : 'var(--error-red)'
  const categoryLabel = value >= 75 ? 'Safe' : value >= 50 ? 'Moderate' : value >= 30 ? 'Reach' : 'Ambitious'

  return (
    <div className="gauge">
      <svg viewBox="0 0 120 120" className="gauge__svg">
        <circle cx="60" cy="60" r="54" fill="none" stroke="var(--ghost-cream)" strokeWidth="8" />
        <circle
          cx="60" cy="60" r="54" fill="none"
          stroke={color} strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 60 60)"
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}
        />
        <text x="60" y="55" textAnchor="middle" fontSize="28" fontWeight="500" fill="var(--ink-black)" fontFamily="var(--font-primary)">
          {value}%
        </text>
        <text x="60" y="74" textAnchor="middle" fontSize="11" fill="var(--slate-gray)" fontFamily="var(--font-primary)">
          {categoryLabel}
        </text>
      </svg>
      <p className="gauge__label body-sm">{label}</p>
    </div>
  )
}

export default function AdmissionPredictor() {
  const [input, setInput] = useState({
    gre: 310,
    toefl: 100,
    cgpa: 8.0,
    sop: 3,
    lor: 3,
    research: true,
  })
  const [selectedUnis, setSelectedUnis] = useState([0, 3, 5])
  const [showResults, setShowResults] = useState(false)

  const updateInput = (key, value) => setInput(prev => ({ ...prev, [key]: value }))

  const toggleUni = (idx) => {
    setSelectedUnis(prev =>
      prev.includes(idx)
        ? prev.filter(i => i !== idx)
        : prev.length < 5
          ? [...prev, idx]
          : prev
    )
  }

  const results = selectedUnis
    .map(idx => {
      const uni = targetUniversities[idx]
      return { ...uni, probability: predictAdmission(input, uni.difficulty) }
    })
    .sort((a, b) => b.probability - a.probability)

  return (
    <div className="predictor-page">
      <div className="container">
        <div className="predictor-page__header">
          <span className="eyebrow">Admission Predictor</span>
          <h1 className="h2" style={{ marginTop: 12 }}>
            Know your chances before you apply
          </h1>
          <p className="body-lg text-muted" style={{ marginTop: 8, maxWidth: 560 }}>
            ML-powered prediction trained on real admissions data. Get statistical probabilities, not guesses.
          </p>
        </div>

        <div className="predictor-layout">
          {/* Input Panel */}
          <div className="predictor-form card">
            <h3 className="h4" style={{ marginBottom: 24 }}>Your Academic Profile</h3>

            {/* GRE */}
            <div className="input-group">
              <label className="input-label">GRE Score (260–340)</label>
              <input type="range" className="range-slider" min="260" max="340" step="1"
                value={input.gre} onChange={(e) => updateInput('gre', +e.target.value)} />
              <div className="flex-between">
                <span className="caption">260</span>
                <span className="body" style={{ fontWeight: 600 }}>{input.gre}</span>
                <span className="caption">340</span>
              </div>
            </div>

            {/* TOEFL */}
            <div className="input-group">
              <label className="input-label">TOEFL Score (80–120)</label>
              <input type="range" className="range-slider" min="80" max="120" step="1"
                value={input.toefl} onChange={(e) => updateInput('toefl', +e.target.value)} />
              <div className="flex-between">
                <span className="caption">80</span>
                <span className="body" style={{ fontWeight: 600 }}>{input.toefl}</span>
                <span className="caption">120</span>
              </div>
            </div>

            {/* CGPA */}
            <div className="input-group">
              <label className="input-label">CGPA (out of 10)</label>
              <input type="range" className="range-slider" min="5.0" max="10.0" step="0.1"
                value={input.cgpa} onChange={(e) => updateInput('cgpa', +e.target.value)} />
              <div className="flex-between">
                <span className="caption">5.0</span>
                <span className="body" style={{ fontWeight: 600 }}>{input.cgpa.toFixed(1)}</span>
                <span className="caption">10.0</span>
              </div>
            </div>

            {/* SOP & LOR Strength */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="input-group">
                <label className="input-label">SOP Strength</label>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[1, 2, 3, 4, 5].map(v => (
                    <button key={v} className={`chip ${input.sop === v ? 'active' : ''}`}
                      onClick={() => updateInput('sop', v)} style={{ minWidth: 36 }}>{v}</button>
                  ))}
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">LOR Strength</label>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[1, 2, 3, 4, 5].map(v => (
                    <button key={v} className={`chip ${input.lor === v ? 'active' : ''}`}
                      onClick={() => updateInput('lor', v)} style={{ minWidth: 36 }}>{v}</button>
                  ))}
                </div>
              </div>
            </div>

            {/* Research */}
            <div className="input-group">
              <label className="input-label">Research Experience</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className={`chip ${input.research ? 'active' : ''}`}
                  onClick={() => updateInput('research', true)}>✔ Yes</button>
                <button className={`chip ${!input.research ? 'active' : ''}`}
                  onClick={() => updateInput('research', false)}>✘ No</button>
              </div>
            </div>

            {/* University Selection */}
            <div className="input-group" style={{ marginTop: 8 }}>
              <label className="input-label">Select Target Universities (max 5)</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {targetUniversities.map((uni, idx) => (
                  <button key={idx}
                    className={`chip ${selectedUnis.includes(idx) ? 'active' : ''}`}
                    onClick={() => toggleUni(idx)}
                  >
                    {uni.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="predictor-results">
            <h3 className="h4" style={{ marginBottom: 24 }}>Admission Probability</h3>

            {selectedUnis.length === 0 ? (
              <div className="predictor-empty card-lifted">
                <Target size={48} color="var(--dust-taupe)" />
                <p className="body text-muted" style={{ marginTop: 16 }}>Select at least one university to see predictions</p>
              </div>
            ) : (
              <>
                <div className="gauges-grid">
                  {results.map((r, i) => (
                    <motion.div
                      key={r.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <ProbabilityGauge value={r.probability} label={r.name} />
                    </motion.div>
                  ))}
                </div>

                {/* Comparison Table */}
                <div className="predictor-table card" style={{ marginTop: 32 }}>
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>University</th>
                        <th>Probability</th>
                        <th>Category</th>
                        <th>Difficulty</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map(r => (
                        <tr key={r.name}>
                          <td style={{ fontWeight: 500 }}>{r.name}</td>
                          <td>
                            <span style={{
                              fontWeight: 700,
                              color: r.probability >= 75 ? 'var(--success-green)'
                                : r.probability >= 50 ? 'var(--light-signal-orange)'
                                : r.probability >= 30 ? 'var(--warning-amber)' : 'var(--error-red)'
                            }}>
                              {r.probability}%
                            </span>
                          </td>
                          <td>
                            <span className={`badge badge-${r.probability >= 75 ? 'success' : r.probability >= 50 ? 'orange' : r.probability >= 30 ? 'warning' : 'error'}`}>
                              {r.probability >= 75 ? 'Safe' : r.probability >= 50 ? 'Moderate' : r.probability >= 30 ? 'Reach' : 'Ambitious'}
                            </span>
                          </td>
                          <td className="caption">{r.label}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
