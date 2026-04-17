import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Compass, ArrowRight, ArrowLeft, MapPin, DollarSign,
  Clock, Award, Globe, Search, Star, Filter,
  ChevronDown, ExternalLink, BookOpen, Briefcase
} from 'lucide-react'
import './CareerNavigator.css'

/* ── University Seed Data ── */
const universities = [
  { id: 1, name: 'Massachusetts Institute of Technology', shortName: 'MIT', country: 'USA', city: 'Cambridge, MA', qsRank: 1, tuitionUSD: 57590, duration: 24, acceptRate: 4, avgGPA: 3.9, field: 'STEM', postWork: 36, tier: 'tier1', tags: ['Research', 'Innovation', 'STEM'] },
  { id: 2, name: 'University of Oxford', shortName: 'Oxford', country: 'UK', city: 'Oxford', qsRank: 3, tuitionUSD: 38620, duration: 12, acceptRate: 17, avgGPA: 3.7, field: 'General', postWork: 24, tier: 'tier1', tags: ['Research', 'Humanities', 'Prestige'] },
  { id: 3, name: 'Imperial College London', shortName: 'Imperial', country: 'UK', city: 'London', qsRank: 6, tuitionUSD: 42500, duration: 12, acceptRate: 14, avgGPA: 3.6, field: 'STEM', postWork: 24, tier: 'tier1', tags: ['Engineering', 'Medicine', 'STEM'] },
  { id: 4, name: 'ETH Zurich', shortName: 'ETH Zurich', country: 'Switzerland', city: 'Zurich', qsRank: 7, tuitionUSD: 1460, duration: 24, acceptRate: 27, avgGPA: 3.5, field: 'STEM', postWork: 6, tier: 'tier1', tags: ['Low Tuition', 'Research', 'Engineering'] },
  { id: 5, name: 'University of Toronto', shortName: 'UofT', country: 'Canada', city: 'Toronto', qsRank: 21, tuitionUSD: 44780, duration: 24, acceptRate: 43, avgGPA: 3.5, field: 'General', postWork: 36, tier: 'tier1', tags: ['PGWP', 'Immigration', 'Research'] },
  { id: 6, name: 'University of Melbourne', shortName: 'UMelb', country: 'Australia', city: 'Melbourne', qsRank: 14, tuitionUSD: 33500, duration: 24, acceptRate: 35, avgGPA: 3.4, field: 'General', postWork: 48, tier: 'tier1', tags: ['Post-Study Work', 'Livability'] },
  { id: 7, name: 'Technical University of Munich', shortName: 'TUM', country: 'Germany', city: 'Munich', qsRank: 37, tuitionUSD: 280, duration: 24, acceptRate: 8, avgGPA: 3.3, field: 'STEM', postWork: 18, tier: 'tier1', tags: ['Free Tuition', 'Engineering', 'Research'] },
  { id: 8, name: 'National University of Singapore', shortName: 'NUS', country: 'Singapore', city: 'Singapore', qsRank: 8, tuitionUSD: 29350, duration: 18, acceptRate: 12, avgGPA: 3.6, field: 'Business', postWork: 12, tier: 'tier1', tags: ['Asia Hub', 'Finance', 'Innovation'] },
  { id: 9, name: 'University of British Columbia', shortName: 'UBC', country: 'Canada', city: 'Vancouver', qsRank: 34, tuitionUSD: 38700, duration: 24, acceptRate: 52, avgGPA: 3.3, field: 'General', postWork: 36, tier: 'tier1', tags: ['PGWP', 'Environment', 'Pacific Rim'] },
  { id: 10, name: 'Trinity College Dublin', shortName: 'TCD', country: 'Ireland', city: 'Dublin', qsRank: 81, tuitionUSD: 24500, duration: 12, acceptRate: 55, avgGPA: 3.2, field: 'Tech', postWork: 24, tier: 'tier2', tags: ['Tech Hub', 'Stay Back', 'Affordable'] },
  { id: 11, name: 'University of Warwick', shortName: 'Warwick', country: 'UK', city: 'Coventry', qsRank: 69, tuitionUSD: 31620, duration: 12, acceptRate: 40, avgGPA: 3.3, field: 'Business', postWork: 24, tier: 'tier2', tags: ['MBA', 'Business', '1-Year'] },
  { id: 12, name: 'UNSW Sydney', shortName: 'UNSW', country: 'Australia', city: 'Sydney', qsRank: 19, tuitionUSD: 34600, duration: 24, acceptRate: 30, avgGPA: 3.4, field: 'Engineering', postWork: 48, tier: 'tier1', tags: ['Engineering', 'Post-Study Work'] },
  { id: 13, name: 'University of Amsterdam', shortName: 'UvA', country: 'Netherlands', city: 'Amsterdam', qsRank: 53, tuitionUSD: 16300, duration: 12, acceptRate: 45, avgGPA: 3.2, field: 'Social Sciences', postWork: 12, tier: 'tier2', tags: ['Affordable', 'Europe', 'Culture'] },
  { id: 14, name: 'Georgia Institute of Technology', shortName: 'Georgia Tech', country: 'USA', city: 'Atlanta, GA', qsRank: 45, tuitionUSD: 33020, duration: 24, acceptRate: 18, avgGPA: 3.7, field: 'STEM', postWork: 36, tier: 'tier1', tags: ['STEM OPT', 'Engineering', 'Value'] },
  { id: 15, name: 'University of Edinburgh', shortName: 'Edinburgh', country: 'UK', city: 'Edinburgh', qsRank: 27, tuitionUSD: 30540, duration: 12, acceptRate: 36, avgGPA: 3.4, field: 'General', postWork: 24, tier: 'tier1', tags: ['Research', 'Data Science', 'Culture'] },
]

/* ── Step Wizard ── */
const STEPS = ['Academic Profile', 'Preferences', 'Career Goals']

const countryOptions = ['USA', 'UK', 'Canada', 'Australia', 'Germany', 'Ireland', 'Singapore', 'Netherlands', 'Switzerland']
const fieldOptions = ['STEM', 'Business', 'Humanities', 'Social Sciences', 'Medicine', 'Law', 'Arts', 'General']
const budgetOptions = ['Under $10K/yr', '$10K–$25K/yr', '$25K–$45K/yr', '$45K+/yr', 'No Constraint']

function calculateMatch(uni, profile) {
  let score = 0
  if (profile.countries.length === 0 || profile.countries.includes(uni.country)) score += 25
  if (profile.field === '' || uni.field === profile.field || uni.field === 'General') score += 20
  if (profile.cgpa > 0 && uni.avgGPA > 0) {
    const gpaDiff = Math.abs(profile.cgpa - uni.avgGPA)
    score += Math.max(0, 20 - gpaDiff * 20)
  } else {
    score += 10
  }
  if (profile.budgetPref === 'No Constraint') score += 15
  else if (profile.budgetPref === 'Under $10K/yr' && uni.tuitionUSD < 10000) score += 15
  else if (profile.budgetPref === '$10K–$25K/yr' && uni.tuitionUSD < 25000) score += 15
  else if (profile.budgetPref === '$25K–$45K/yr' && uni.tuitionUSD < 45000) score += 15
  else if (profile.budgetPref === '$45K+/yr') score += 15
  else score += 5
  if (profile.workVisaImportance === 'high' && uni.postWork >= 24) score += 20
  else if (profile.workVisaImportance === 'medium' && uni.postWork >= 12) score += 15
  else score += 10
  return Math.min(Math.round(score), 99)
}

export default function CareerNavigator() {
  const [step, setStep] = useState(0)
  const [showResults, setShowResults] = useState(false)
  const [profile, setProfile] = useState({
    degree: 'MS',
    cgpa: 3.5,
    field: '',
    countries: [],
    budgetPref: 'No Constraint',
    duration: 'any',
    workVisaImportance: 'high',
    careerGoal: '',
  })
  const [results, setResults] = useState([])
  const [filterCountry, setFilterCountry] = useState('All')

  const updateProfile = (key, value) => {
    setProfile(prev => ({ ...prev, [key]: value }))
  }

  const toggleCountry = (country) => {
    setProfile(prev => ({
      ...prev,
      countries: prev.countries.includes(country)
        ? prev.countries.filter(c => c !== country)
        : [...prev.countries, country]
    }))
  }

  const handleSubmit = () => {
    const matched = universities
      .map(uni => ({ ...uni, matchScore: calculateMatch(uni, profile) }))
      .sort((a, b) => b.matchScore - a.matchScore)
    setResults(matched)
    setShowResults(true)
  }

  const filteredResults = filterCountry === 'All'
    ? results
    : results.filter(r => r.country === filterCountry)

  return (
    <div className="navigator-page">
      <div className="container">
        {/* Header */}
        <div className="navigator-page__header">
          <span className="eyebrow">AI Career Navigator</span>
          <h1 className="h2" style={{ marginTop: 12 }}>
            Find your perfect university match
          </h1>
          <p className="body-lg text-muted" style={{ marginTop: 8, maxWidth: 560 }}>
            Tell us about yourself. Our AI analyzes 5,000+ programs to find your ideal fit.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="wizard"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              className="wizard"
            >
              {/* Progress */}
              <div className="wizard__progress">
                {STEPS.map((s, i) => (
                  <div key={i} className={`wizard__step ${i <= step ? 'wizard__step--active' : ''}`}>
                    <div className="wizard__step-dot">{i + 1}</div>
                    <span className="body-sm">{s}</span>
                  </div>
                ))}
                <div className="progress-bar" style={{ marginTop: 12 }}>
                  <div className="progress-bar-fill orange" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
                </div>
              </div>

              {/* Step Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.3 }}
                  className="wizard__content card"
                >
                  {step === 0 && (
                    <div className="wizard__fields">
                      <h3 className="h3">Tell us about your academic background</h3>

                      <div className="input-group">
                        <label className="input-label">Target Degree</label>
                        <div style={{ display: 'flex', gap: 8 }}>
                          {['MS', 'MBA', 'PhD', 'MFA'].map(d => (
                            <button
                              key={d}
                              className={`chip ${profile.degree === d ? 'active' : ''}`}
                              onClick={() => updateProfile('degree', d)}
                            >
                              {d}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="input-group">
                        <label className="input-label">Current CGPA (out of 4.0)</label>
                        <input
                          type="range"
                          className="range-slider"
                          min="2.0"
                          max="4.0"
                          step="0.1"
                          value={profile.cgpa}
                          onChange={(e) => updateProfile('cgpa', parseFloat(e.target.value))}
                        />
                        <div className="flex-between">
                          <span className="caption">2.0</span>
                          <span className="body" style={{ fontWeight: 600 }}>{profile.cgpa.toFixed(1)}</span>
                          <span className="caption">4.0</span>
                        </div>
                      </div>

                      <div className="input-group">
                        <label className="input-label">Field of Study</label>
                        <select
                          className="select-field"
                          value={profile.field}
                          onChange={(e) => updateProfile('field', e.target.value)}
                        >
                          <option value="">Select a field</option>
                          {fieldOptions.map(f => <option key={f} value={f}>{f}</option>)}
                        </select>
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="wizard__fields">
                      <h3 className="h3">Where do you want to study?</h3>

                      <div className="input-group">
                        <label className="input-label">Preferred Countries (select multiple)</label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                          {countryOptions.map(c => (
                            <button
                              key={c}
                              className={`chip ${profile.countries.includes(c) ? 'active' : ''}`}
                              onClick={() => toggleCountry(c)}
                            >
                              <Globe size={14} />
                              {c}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="input-group">
                        <label className="input-label">Annual Budget Preference</label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                          {budgetOptions.map(b => (
                            <button
                              key={b}
                              className={`chip ${profile.budgetPref === b ? 'active' : ''}`}
                              onClick={() => updateProfile('budgetPref', b)}
                            >
                              <DollarSign size={14} />
                              {b}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="input-group">
                        <label className="input-label">Program Duration</label>
                        <div style={{ display: 'flex', gap: 8 }}>
                          {[{ v: 'any', l: 'Any' }, { v: '12', l: '1 Year' }, { v: '24', l: '2 Years' }].map(d => (
                            <button
                              key={d.v}
                              className={`chip ${profile.duration === d.v ? 'active' : ''}`}
                              onClick={() => updateProfile('duration', d.v)}
                            >
                              <Clock size={14} />
                              {d.l}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="wizard__fields">
                      <h3 className="h3">What are your career goals?</h3>

                      <div className="input-group">
                        <label className="input-label">Post-Study Work Visa Importance</label>
                        <div style={{ display: 'flex', gap: 8 }}>
                          {[{ v: 'low', l: '🟢 Low' }, { v: 'medium', l: '🟡 Medium' }, { v: 'high', l: '🔴 Critical' }].map(w => (
                            <button
                              key={w.v}
                              className={`chip ${profile.workVisaImportance === w.v ? 'active' : ''}`}
                              onClick={() => updateProfile('workVisaImportance', w.v)}
                            >
                              {w.l}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="input-group">
                        <label className="input-label">Career Goal (optional)</label>
                        <input
                          type="text"
                          className="input-field"
                          placeholder="e.g., Data Scientist at a FAANG company"
                          value={profile.careerGoal}
                          onChange={(e) => updateProfile('careerGoal', e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="wizard__nav">
                {step > 0 && (
                  <button className="btn-secondary" onClick={() => setStep(step - 1)}>
                    <ArrowLeft size={16} /> Back
                  </button>
                )}
                <div style={{ flex: 1 }} />
                {step < STEPS.length - 1 ? (
                  <button className="btn-primary" onClick={() => setStep(step + 1)}>
                    Continue <ArrowRight size={16} />
                  </button>
                ) : (
                  <button className="btn-primary btn-lg" onClick={handleSubmit}>
                    <Compass size={18} /> Find My Match
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              className="results"
            >
              {/* Results Header */}
              <div className="results__header">
                <div>
                  <h2 className="h3">Your Top Matches</h2>
                  <p className="body-sm text-muted">{filteredResults.length} universities matched your profile</p>
                </div>
                <div className="results__actions">
                  <button className="btn-secondary btn-sm" onClick={() => { setShowResults(false); setStep(0) }}>
                    <ArrowLeft size={14} /> Modify Search
                  </button>
                  <select
                    className="select-field"
                    value={filterCountry}
                    onChange={(e) => setFilterCountry(e.target.value)}
                    style={{ width: 'auto', minWidth: 140 }}
                  >
                    <option value="All">All Countries</option>
                    {[...new Set(results.map(r => r.country))].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Result Cards */}
              <div className="results__grid">
                {filteredResults.map((uni, i) => (
                  <motion.div
                    key={uni.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="uni-card card"
                  >
                    <div className="uni-card__header">
                      <div className="uni-card__rank">
                        <Award size={14} />
                        <span>#{uni.qsRank}</span>
                      </div>
                      <div className={`badge badge-${uni.tier === 'tier1' ? 'success' : uni.tier === 'tier2' ? 'warning' : 'error'}`}>
                        {uni.tier.replace('tier', 'Tier ')}
                      </div>
                    </div>

                    <h3 className="h4" style={{ marginTop: 12 }}>{uni.name}</h3>
                    <p className="body-sm text-muted" style={{ marginTop: 4 }}>
                      <MapPin size={13} style={{ display: 'inline', verticalAlign: -2 }} /> {uni.city}, {uni.country}
                    </p>

                    {/* Match Score */}
                    <div className="uni-card__match">
                      <div className="uni-card__match-bar">
                        <div className="progress-bar">
                          <div
                            className={`progress-bar-fill ${uni.matchScore > 80 ? 'success' : 'orange'}`}
                            style={{ width: `${uni.matchScore}%` }}
                          />
                        </div>
                        <span className="body-sm" style={{ fontWeight: 700, minWidth: 40, textAlign: 'right' }}>
                          {uni.matchScore}%
                        </span>
                      </div>
                      <span className="caption">Match Score</span>
                    </div>

                    {/* Details */}
                    <div className="uni-card__details">
                      <div className="uni-card__detail">
                        <DollarSign size={14} />
                        <span>${uni.tuitionUSD.toLocaleString()}/yr</span>
                      </div>
                      <div className="uni-card__detail">
                        <Clock size={14} />
                        <span>{uni.duration} months</span>
                      </div>
                      <div className="uni-card__detail">
                        <Briefcase size={14} />
                        <span>{uni.postWork}mo work visa</span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="uni-card__tags">
                      {uni.tags.map(tag => (
                        <span key={tag} className="chip" style={{ fontSize: 11, padding: '3px 10px' }}>{tag}</span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
