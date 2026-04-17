import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Compass, BarChart3, Calculator, FileText,
  Clock, Trophy, Target, Flame, Star,
  ArrowRight, CheckCircle2, BookOpen
} from 'lucide-react'
import './Dashboard.css'

/* ── Mock Data ── */
const quests = [
  { title: 'Complete your academic profile', progress: 80, xp: 50, icon: Target },
  { title: 'Run admission predictions for 3 universities', progress: 33, xp: 75, icon: BarChart3 },
  { title: 'Calculate ROI for your top program', progress: 0, xp: 60, icon: Calculator },
  { title: 'Complete "Understanding EMI" module', progress: 0, xp: 60, icon: BookOpen },
]

const badges = [
  { name: 'Explorer', icon: '🧭', earned: true },
  { name: 'Data Driven', icon: '📊', earned: true },
  { name: 'Streak 7', icon: '🔥', earned: false },
  { name: 'ROI Expert', icon: '💰', earned: false },
  { name: 'App Ready', icon: '📝', earned: false },
  { name: 'Financial Wizard', icon: '🧙', earned: false },
]

const shortlisted = [
  { name: 'University of Toronto', country: 'Canada', match: 92 },
  { name: 'Imperial College London', country: 'UK', match: 87 },
  { name: 'TU Munich', country: 'Germany', match: 84 },
]

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-page__header">
          <div>
            <span className="eyebrow">Dashboard</span>
            <h1 className="h2" style={{ marginTop: 8 }}>Welcome back, Explorer</h1>
            <p className="body text-muted" style={{ marginTop: 4 }}>Here's your journey at a glance.</p>
          </div>
          <div className="dashboard-streak">
            <Flame size={24} color="var(--signal-orange)" />
            <div>
              <div className="body" style={{ fontWeight: 700 }}>3 Day Streak</div>
              <div className="caption">Keep it going!</div>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          {/* Profile Completion */}
          <motion.div className="card dashboard-profile" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <h3 className="h4">Profile Completion</h3>
            <div className="dashboard-profile__ring">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="52" fill="none" stroke="var(--ghost-cream)" strokeWidth="10" />
                <circle cx="60" cy="60" r="52" fill="none" stroke="var(--signal-orange)" strokeWidth="10"
                  strokeDasharray={`${0.65 * 2 * Math.PI * 52} ${2 * Math.PI * 52}`}
                  strokeLinecap="round" transform="rotate(-90 60 60)" />
                <text x="60" y="58" textAnchor="middle" fontSize="28" fontWeight="500" fill="var(--ink-black)" fontFamily="var(--font-primary)">65%</text>
                <text x="60" y="76" textAnchor="middle" fontSize="11" fill="var(--slate-gray)" fontFamily="var(--font-primary)">Complete</text>
              </svg>
            </div>
            <p className="body-sm text-muted text-center" style={{ marginTop: 16 }}>
              Add test scores and financial info to unlock loan estimates
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div className="card dashboard-stats" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h3 className="h4" style={{ marginBottom: 20 }}>Quick Stats</h3>
            <div className="dashboard-stats__grid">
              <div className="card-stat" style={{ background: 'var(--lifted-cream)' }}>
                <div className="stat-value" style={{ fontSize: 28 }}>3</div>
                <div className="stat-label">Shortlisted</div>
              </div>
              <div className="card-stat" style={{ background: 'var(--lifted-cream)' }}>
                <div className="stat-value" style={{ fontSize: 28 }}>87%</div>
                <div className="stat-label">Best Match</div>
              </div>
              <div className="card-stat" style={{ background: 'var(--lifted-cream)' }}>
                <div className="stat-value" style={{ fontSize: 28 }}>420</div>
                <div className="stat-label">XP Earned</div>
              </div>
              <div className="card-stat" style={{ background: 'var(--lifted-cream)' }}>
                <div className="stat-value" style={{ fontSize: 28 }}>2</div>
                <div className="stat-label">Badges</div>
              </div>
            </div>
          </motion.div>

          {/* Active Quests */}
          <motion.div className="card dashboard-quests" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h3 className="h4" style={{ marginBottom: 20 }}>Active Quests</h3>
            <div className="quest-list">
              {quests.map((q, i) => (
                <div key={i} className="quest-item">
                  <div className="quest-item__icon">
                    <q.icon size={18} />
                  </div>
                  <div className="quest-item__content">
                    <div className="body-sm" style={{ fontWeight: 500 }}>{q.title}</div>
                    <div className="progress-bar" style={{ marginTop: 6 }}>
                      <div className="progress-bar-fill orange" style={{ width: `${q.progress}%` }} />
                    </div>
                  </div>
                  <span className="badge badge-cream">{q.xp} XP</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Shortlisted Universities */}
          <motion.div className="card dashboard-shortlist" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <div className="flex-between" style={{ marginBottom: 20 }}>
              <h3 className="h4">Shortlisted Universities</h3>
              <Link to="/navigator" className="btn-ghost" style={{ fontSize: 14 }}>View All</Link>
            </div>
            {shortlisted.map((u, i) => (
              <div key={i} className="shortlist-item">
                <div>
                  <div className="body-sm" style={{ fontWeight: 600 }}>{u.name}</div>
                  <div className="caption">{u.country}</div>
                </div>
                <div className="badge badge-success">{u.match}% Match</div>
              </div>
            ))}
          </motion.div>

          {/* Badges */}
          <motion.div className="card dashboard-badges" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h3 className="h4" style={{ marginBottom: 20 }}>Badges</h3>
            <div className="badges-grid">
              {badges.map((b, i) => (
                <div key={i} className={`badge-item ${b.earned ? 'badge-item--earned' : ''}`}>
                  <span className="badge-item__icon">{b.icon}</span>
                  <span className="caption">{b.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div className="card dashboard-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <h3 className="h4" style={{ marginBottom: 20 }}>Quick Actions</h3>
            <div className="actions-list">
              {[
                { icon: Compass, label: 'Find Universities', path: '/navigator' },
                { icon: BarChart3, label: 'Predict Admissions', path: '/predictor' },
                { icon: Calculator, label: 'Calculate ROI', path: '/roi' },
              ].map((a, i) => (
                <Link key={i} to={a.path} className="action-item">
                  <a.icon size={20} />
                  <span className="body-sm" style={{ fontWeight: 500 }}>{a.label}</span>
                  <ArrowRight size={16} style={{ marginLeft: 'auto' }} />
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
