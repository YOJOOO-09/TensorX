import { Link } from 'react-router-dom'
import { GraduationCap, Linkedin, Twitter, Youtube, Instagram, ExternalLink } from 'lucide-react'
import './Footer.css'

const footerLinks = {
  'Products': [
    { label: 'Career Navigator', path: '/navigator' },
    { label: 'Admission Predictor', path: '/predictor' },
    { label: 'ROI Calculator', path: '/roi' },
    { label: 'Loan Marketplace', path: '/loans' },
    { label: 'SOP Copilot', path: '/sop' },
  ],
  'Resources': [
    { label: 'Financial Literacy', path: '/learn' },
    { label: 'University Rankings', path: '/rankings', external: true },
    { label: 'Visa Guide', path: '/visa-guide' },
    { label: 'Blog', path: '/blog' },
    { label: 'API Docs', path: '/docs', external: true },
  ],
  'Company': [
    { label: 'About Us', path: '/about' },
    { label: 'Careers', path: '/careers' },
    { label: 'Press', path: '/press' },
    { label: 'Contact', path: '/contact' },
    { label: 'Partners', path: '/partners' },
  ],
  'Need Help?': [
    { label: 'Support Center', path: '/support', icon: '💬' },
    { label: 'Loan Eligibility', path: '/eligibility', icon: '💳' },
    { label: 'Find a University', path: '/navigator', icon: '📍' },
    { label: 'FAQ', path: '/faq', icon: '❓' },
  ],
}

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="container">
        {/* Conversational Headline */}
        <h2 className="footer__headline h2">
          We're always here when you need us — from your first university search to your final loan disbursal.
        </h2>

        {/* Link Grid */}
        <div className="footer__grid">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="footer__column">
              <h3 className="footer__column-header">{category}</h3>
              <ul className="footer__link-list">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="footer__link">
                      {link.icon && <span className="footer__link-icon">{link.icon}</span>}
                      {link.label}
                      {link.external && <ExternalLink size={12} style={{ marginLeft: 4 }} />}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider-light" />

        {/* Bottom Row */}
        <div className="footer__bottom">
          <div className="footer__copyright">
            <div className="footer__logo">
              <div className="footer__logo-mark">
                <GraduationCap size={18} />
              </div>
              <span>EduFin AI</span>
            </div>
            <p className="footer__legal">© {new Date().getFullYear()} EduFin AI. All rights reserved.</p>
          </div>

          <div className="footer__bottom-links">
            <a href="/privacy" className="footer__small-link">Privacy Policy</a>
            <a href="/terms" className="footer__small-link">Terms of Service</a>
            <a href="/cookies" className="footer__small-link">Cookie Preferences</a>
          </div>

          <div className="footer__socials">
            <a href="#" className="footer__social-icon" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="#" className="footer__social-icon" aria-label="Twitter"><Twitter size={18} /></a>
            <a href="#" className="footer__social-icon" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#" className="footer__social-icon" aria-label="YouTube"><Youtube size={18} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
