import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Search, GraduationCap } from 'lucide-react'
import './Navbar.css'

const navLinks = [
  { path: '/navigator', label: 'Career Navigator' },
  { path: '/predictor', label: 'Admission Predictor' },
  { path: '/roi', label: 'ROI Calculator' },
  { path: '/dashboard', label: 'Dashboard' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileOpen(false)
  }, [location])

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`} id="main-nav">
        <div className="navbar__pill">
          {/* Logo */}
          <Link to="/" className="navbar__logo" id="nav-logo">
            <div className="navbar__logo-mark">
              <GraduationCap size={22} />
            </div>
            <span className="navbar__logo-text">EduFin AI</span>
          </Link>

          {/* Desktop Links */}
          <div className="navbar__links">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
                id={`nav-${link.path.slice(1)}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="navbar__actions">
            <button className="btn-icon navbar__search" id="nav-search" aria-label="Search">
              <Search size={18} />
            </button>
            <Link to="/auth" className="btn-primary btn-sm" id="nav-cta">
              Get Started
            </Link>
            <button
              className="navbar__hamburger"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Toggle menu"
              id="nav-menu-toggle"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div className="navbar__mobile-overlay" id="mobile-nav">
          <div className="navbar__mobile-menu">
            {navLinks.map((link, i) => (
              <Link
                key={link.path}
                to={link.path}
                className="navbar__mobile-link"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/auth" className="btn-primary btn-lg" style={{ marginTop: 24 }}>
              Get Started — Free
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
