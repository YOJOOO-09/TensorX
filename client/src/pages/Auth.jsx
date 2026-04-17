import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Lock, User, Phone, GraduationCap, ArrowRight, Eye, EyeOff } from 'lucide-react'
import './Auth.css'

export default function Auth() {
  const [mode, setMode] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', education: 'undergraduate' })

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: Connect to backend auth API
    alert(`${mode === 'login' ? 'Logged in' : 'Registered'} successfully! (Demo mode)`)
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Panel — Branding */}
        <div className="auth-brand">
          <div className="auth-brand__content">
            <div className="auth-brand__logo">
              <GraduationCap size={28} />
            </div>
            <h2 className="h2 text-cream" style={{ marginTop: 24 }}>
              Your journey to global education starts here.
            </h2>
            <p className="body text-cream" style={{ marginTop: 16, opacity: 0.7 }}>
              Join 12,500+ students who chose data over drama. Free forever for students.
            </p>
            <div className="auth-brand__features" style={{ marginTop: 40 }}>
              {[
                'AI-powered university matching',
                'ML admission probability predictions',
                'Interactive ROI calculator',
                'Loan marketplace with 15+ lenders',
              ].map((f, i) => (
                <div key={i} className="auth-brand__feature">
                  <div className="auth-brand__check">✓</div>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative arc */}
          <svg className="auth-brand__arc" viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="200" r="180" fill="none" stroke="rgba(243,115,56,0.15)" strokeWidth="1.5" />
            <circle cx="200" cy="200" r="140" fill="none" stroke="rgba(243,115,56,0.1)" strokeWidth="1" />
          </svg>
        </div>

        {/* Right Panel — Form */}
        <div className="auth-form-panel">
          <div className="auth-form-wrapper">
            {/* Tab Toggle */}
            <div className="tab-group" style={{ marginBottom: 32, alignSelf: 'center' }}>
              <button className={`tab ${mode === 'login' ? 'active' : ''}`} onClick={() => setMode('login')} id="auth-login-tab">
                Sign In
              </button>
              <button className={`tab ${mode === 'register' ? 'active' : ''}`} onClick={() => setMode('register')} id="auth-register-tab">
                Create Account
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.form
                key={mode}
                initial={{ opacity: 0, x: mode === 'login' ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: mode === 'login' ? 20 : -20 }}
                transition={{ duration: 0.25 }}
                className="auth-form"
                onSubmit={handleSubmit}
              >
                <h3 className="h3">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h3>
                <p className="body-sm text-muted" style={{ marginTop: 4 }}>
                  {mode === 'login' ? 'Sign in to access your dashboard' : 'Start your education journey — free forever'}
                </p>

                {mode === 'register' && (
                  <div className="input-group">
                    <label className="input-label">Full Name</label>
                    <div className="auth-input-wrap">
                      <User size={18} className="auth-input-icon" />
                      <input type="text" className="input-field auth-input" placeholder="Priya Sharma"
                        value={form.name} onChange={(e) => update('name', e.target.value)} required id="auth-name" />
                    </div>
                  </div>
                )}

                <div className="input-group">
                  <label className="input-label">Email</label>
                  <div className="auth-input-wrap">
                    <Mail size={18} className="auth-input-icon" />
                    <input type="email" className="input-field auth-input" placeholder="priya@example.com"
                      value={form.email} onChange={(e) => update('email', e.target.value)} required id="auth-email" />
                  </div>
                </div>

                {mode === 'register' && (
                  <div className="input-group">
                    <label className="input-label">Phone</label>
                    <div className="auth-input-wrap">
                      <Phone size={18} className="auth-input-icon" />
                      <input type="tel" className="input-field auth-input" placeholder="+91 98765 43210"
                        value={form.phone} onChange={(e) => update('phone', e.target.value)} id="auth-phone" />
                    </div>
                  </div>
                )}

                <div className="input-group">
                  <label className="input-label">Password</label>
                  <div className="auth-input-wrap">
                    <Lock size={18} className="auth-input-icon" />
                    <input type={showPassword ? 'text' : 'password'} className="input-field auth-input"
                      placeholder="••••••••" value={form.password}
                      onChange={(e) => update('password', e.target.value)} required id="auth-password" />
                    <button type="button" className="auth-toggle-pw" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {mode === 'register' && (
                  <div className="input-group">
                    <label className="input-label">Current Education Level</label>
                    <select className="select-field" value={form.education}
                      onChange={(e) => update('education', e.target.value)} id="auth-education">
                      <option value="undergraduate">Undergraduate (2nd–4th Year)</option>
                      <option value="graduate">Graduate</option>
                      <option value="professional">Working Professional</option>
                    </select>
                  </div>
                )}

                <button type="submit" className="btn-primary btn-lg" style={{ width: '100%', marginTop: 8 }} id="auth-submit">
                  {mode === 'login' ? 'Sign In' : 'Create Free Account'}
                  <ArrowRight size={18} />
                </button>

                {mode === 'login' && (
                  <p className="body-sm text-muted text-center" style={{ marginTop: 16 }}>
                    Don't have an account?{' '}
                    <button type="button" className="btn-ghost" onClick={() => setMode('register')}
                      style={{ fontSize: 14, padding: 0 }}>Create one</button>
                  </p>
                )}
              </motion.form>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
