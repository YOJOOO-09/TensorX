import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  Compass, BarChart3, Calculator, ArrowRight,
  GraduationCap, Users, Globe, TrendingUp,
  CheckCircle2, FileText, DollarSign, Sparkles,
  ChevronRight, Star, Shield, Zap
} from 'lucide-react'
import './Landing.css'

/* ── Animation Variants ── */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }
}

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } }
}

function AnimatedSection({ children, className }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ── Stats Data ── */
const stats = [
  { value: '1.3M+', label: 'Indian Students Abroad', icon: Globe },
  { value: '₹35L–2Cr', label: 'Avg. Degree Cost', icon: DollarSign },
  { value: '15+', label: 'Partner Lenders', icon: Shield },
  { value: '48hrs', label: 'Loan Offer Turnaround', icon: Zap },
]

/* ── Feature Cards ── */
const features = [
  {
    icon: Compass,
    title: 'AI Career Navigator',
    desc: 'Semantic matching across 5,000+ programs. Discover your perfect university in seconds, not months.',
    link: '/navigator',
    color: '#CF4500',
  },
  {
    icon: BarChart3,
    title: 'Admission Predictor',
    desc: 'ML-powered probability engine trained on real admissions data. Know your exact chances before you apply.',
    link: '/predictor',
    color: '#F37338',
  },
  {
    icon: Calculator,
    title: 'ROI Calculator',
    desc: 'Break-even timelines, NPV analysis, and Monte Carlo simulations. Make data-driven education investments.',
    link: '/roi',
    color: '#3860BE',
  },
]

/* ── How It Works Steps ── */
const steps = [
  { icon: Sparkles, title: 'Discover', desc: 'Tell us your goals — AI matches you with the best global programs.' },
  { icon: BarChart3, title: 'Analyze', desc: 'Get admission probabilities, ROI projections, and loan estimates.' },
  { icon: FileText, title: 'Apply', desc: 'AI-assisted SOP writing, timeline management, and doc verification.' },
  { icon: DollarSign, title: 'Fund', desc: 'Lenders compete for your profile. Accept the best loan in 48 hours.' },
]

/* ── Testimonials ── */
const testimonials = [
  {
    name: 'Priya Sharma',
    university: 'University of Toronto',
    program: 'MS Computer Science',
    quote: 'EduFin showed me I was competitive for Tier 1 universities when my consultant said otherwise. Secured a ₹45L unsecured loan in 3 days.',
    rating: 5,
  },
  {
    name: 'Arjun Mehta',
    university: 'Imperial College London',
    program: 'MBA',
    quote: 'The ROI calculator convinced my parents this was a sound investment. Break-even in 2.8 years — the data spoke louder than emotions.',
    rating: 5,
  },
  {
    name: 'Sneha Reddy',
    university: 'TU Munich',
    program: 'MS Data Science',
    quote: 'I had no idea Germany offered tuition-free programs. The Career Navigator opened doors I never knew existed.',
    rating: 5,
  },
]

export default function Landing() {
  return (
    <div className="landing">

      {/* ───────────── HERO ───────────── */}
      <section className="hero section-lg" id="hero">
        <div className="hero__bg-accent" aria-hidden="true" />
        <div className="container">
          <AnimatedSection className="hero__content">
            <motion.div variants={fadeUp} className="hero__eyebrow">
              <span className="eyebrow">Your AI Education Copilot</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="hero__title h1">
              Navigate. Predict.<br />
              <span className="hero__title-accent">Finance Your Future.</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="hero__subtitle body-lg">
              The unified platform that guides Indian students from university discovery
              to loan disbursal — powered by AI, backed by data, trusted by thousands.
            </motion.p>

            <motion.div variants={fadeUp} className="hero__actions">
              <Link to="/navigator" className="btn-primary btn-lg" id="hero-cta-primary">
                Start Exploring — Free
                <ArrowRight size={18} />
              </Link>
              <Link to="/roi" className="btn-secondary btn-lg" id="hero-cta-secondary">
                Calculate Your ROI
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="hero__trust">
              <div className="hero__trust-avatars">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="hero__avatar" style={{ '--i': i }}>
                    <GraduationCap size={14} />
                  </div>
                ))}
              </div>
              <p className="body-sm text-muted">
                <strong>12,500+</strong> students matched with their dream universities
              </p>
            </motion.div>
          </AnimatedSection>
        </div>

        {/* Orbital Arc Decoration */}
        <svg className="hero__orbital" viewBox="0 0 800 200" aria-hidden="true">
          <path d="M 50 180 Q 400 -40 750 160" fill="none" stroke="#F37338" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
          <path d="M 100 190 Q 420 20 780 170" fill="none" stroke="#F37338" strokeWidth="1" strokeLinecap="round" opacity="0.2" />
        </svg>
      </section>

      {/* ───────────── STATS BAR ───────────── */}
      <section className="stats section" id="stats">
        <div className="container">
          <AnimatedSection className="stats__grid">
            {stats.map((stat, i) => (
              <motion.div key={i} variants={fadeUp} className="card-stat">
                <stat.icon size={24} className="stats__icon" />
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ───────────── FEATURES ───────────── */}
      <section className="features section-lg" id="features">
        <div className="container">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="features__header text-center">
              <span className="eyebrow">AI-Powered Tools</span>
              <h2 className="h2" style={{ marginTop: 16 }}>
                Everything you need,<br />in one intelligent ecosystem
              </h2>
              <p className="body-lg text-muted" style={{ marginTop: 16, maxWidth: 600, margin: '16px auto 0' }}>
                Stop juggling consultants, banks, and spreadsheets. Our AI tools work together
                to give you a complete picture — for free.
              </p>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="features__grid">
            {features.map((feature, i) => (
              <motion.div key={i} variants={fadeUp}>
                <Link to={feature.link} className="feature-card card" id={`feature-${i}`}>
                  <div className="feature-card__icon" style={{ '--accent': feature.color }}>
                    <feature.icon size={28} />
                  </div>
                  <h3 className="h3" style={{ marginTop: 20 }}>{feature.title}</h3>
                  <p className="body text-muted" style={{ marginTop: 12 }}>{feature.desc}</p>
                  <div className="feature-card__cta">
                    <span className="body-sm" style={{ fontWeight: 500 }}>Explore</span>
                    <ArrowRight size={16} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>

        {/* Ghost Watermark */}
        <div className="ghost-text features__ghost" aria-hidden="true">DISCOVER</div>
      </section>

      {/* ───────────── HOW IT WORKS ───────────── */}
      <section className="how-it-works section-lg" id="how-it-works">
        <div className="container">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center">
              <span className="eyebrow">How It Works</span>
              <h2 className="h2" style={{ marginTop: 16 }}>
                From curiosity to campus,<br />in four intelligent steps
              </h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="how-it-works__steps">
            {steps.map((step, i) => (
              <motion.div key={i} variants={fadeUp} className="step-card">
                <div className="step-card__number">{String(i + 1).padStart(2, '0')}</div>
                <div className="step-card__icon-wrap">
                  <step.icon size={24} />
                </div>
                <h3 className="h4" style={{ marginTop: 16 }}>{step.title}</h3>
                <p className="body-sm text-muted" style={{ marginTop: 8 }}>{step.desc}</p>
                {i < steps.length - 1 && (
                  <div className="step-card__connector" aria-hidden="true">
                    <ChevronRight size={20} />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ───────────── TESTIMONIALS ───────────── */}
      <section className="testimonials section-lg" id="testimonials">
        <div className="container">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center">
              <span className="eyebrow">Student Stories</span>
              <h2 className="h2" style={{ marginTop: 16 }}>
                Real students, real results
              </h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="testimonials__grid">
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeUp} className="testimonial-card card">
                <div className="testimonial-card__stars">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} fill="#F37338" color="#F37338" />
                  ))}
                </div>
                <p className="body" style={{ marginTop: 16, fontStyle: 'italic' }}>"{t.quote}"</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <div className="body-sm" style={{ fontWeight: 600 }}>{t.name}</div>
                    <div className="caption">{t.program} • {t.university}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ───────────── CTA BANNER ───────────── */}
      <section className="cta-banner section" id="cta-banner">
        <div className="container">
          <AnimatedSection className="cta-banner__inner">
            <motion.div variants={fadeUp}>
              <h2 className="h2 text-cream">Ready to take control of your<br />education journey?</h2>
              <p className="body-lg text-cream" style={{ marginTop: 16, opacity: 0.8 }}>
                Join 12,500+ students who chose data over drama. Start free — no credit card required.
              </p>
              <div style={{ marginTop: 32, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <Link to="/navigator" className="btn-primary btn-lg" style={{ background: 'var(--canvas-cream)', color: 'var(--ink-black)', borderColor: 'var(--canvas-cream)' }}>
                  Start Your Journey
                  <ArrowRight size={18} />
                </Link>
                <Link to="/roi" className="btn-secondary btn-lg" style={{ background: 'transparent', color: 'var(--canvas-cream)', borderColor: 'rgba(255,255,255,0.3)' }}>
                  Calculate ROI First
                </Link>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  )
}
