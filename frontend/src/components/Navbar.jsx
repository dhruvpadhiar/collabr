import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { Menu } from 'lucide-react';
import './Navbar.css'; // Add a little separate css if needed, or import landing.css

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link to="/" className="logo">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="8" fill="var(--color-primary)" />
            <path d="M8 14c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="14" cy="14" r="2" fill="#fff" />
          </svg>
          <span>Collabr</span>
        </Link>
        <div className="nav-links">
          <Link to="/login" className="nav-link hide-mobile">Log in</Link>
          <Link to="/signup/business" className="btn btn-primary btn-sm nav-cta hide-mobile">Get Started</Link>
          <ThemeToggle />
          <button className="mobile-menu-btn hide-desktop">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}
