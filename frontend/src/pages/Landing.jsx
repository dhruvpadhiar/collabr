import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import './Landing.css';

export default function Landing() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('collabr_token');
    if (token) navigate('/dashboard', { replace: true });
  }, [navigate]);
  return (
    <div className="landing">
      {/* ---- Navbar ---- */}
      <nav className="nav">
        <div className="nav-inner">
          <Link to="/" className="logo">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="#7c5cfc" />
              <path d="M8 14c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="14" cy="14" r="2" fill="#fff" />
            </svg>
            <span>Collabr</span>
          </Link>
          <div className="nav-links">
            <Link to="/login" className="nav-link">Log in</Link>
            <Link to="/signup/business" className="btn btn-primary nav-cta">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* ---- Hero ---- */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">For Brands & Influencers</span>
          <h1>Connect. Collaborate.<br />Grow Together.</h1>
          <p className="hero-subtitle">
            The easiest way for brands to find the right influencers — and for creators to land paid collaborations.
          </p>
          <div className="hero-actions">
            <Link to="/signup/business" className="btn btn-primary hero-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
              I'm a Business
            </Link>
            <Link to="/signup/influencer" className="btn btn-outline hero-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              I'm an Influencer
            </Link>
          </div>
        </div>

        {/* Decorative blobs */}
        <div className="hero-bg">
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="blob blob-3" />
        </div>
      </section>

      {/* ---- How It Works ---- */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
            </div>
            <h3>Sign Up</h3>
            <p>Create your brand or influencer profile in under two minutes.</p>
          </div>
          <div className="step-card">
            <div className="step-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <h3>Discover</h3>
            <p>Browse influencers by niche, city, and budget — or get discovered by top brands.</p>
          </div>
          <div className="step-card">
            <div className="step-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M7 21v-2a4 4 0 0 1 3-3.87" />
                <circle cx="12" cy="7" r="4" />
                <path d="M22 8l-4 4 4 4" />
                <path d="M2 8l4 4-4 4" />
              </svg>
            </div>
            <h3>Collaborate</h3>
            <p>Connect, negotiate, and close deals — all in one place.</p>
          </div>
        </div>
      </section>

      {/* ---- Footer ---- */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Collabr. Built with purpose.</p>
      </footer>
    </div>
  );
}
