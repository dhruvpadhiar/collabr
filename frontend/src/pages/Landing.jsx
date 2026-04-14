import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import './Landing.css';

export default function Landing() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('collabr_token');
    if (token) navigate('/dashboard', { replace: true });
  }, [navigate]);

  const heroHeadline = "Connect. Collaborate. Grow Together.".split(' ');

  return (
    <div className="landing">
      <Navbar />

      {/* ---- Hero ---- */}
      <section className="hero">
        <div className="hero-content">
          <motion.div 
            className="hero-badge"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            For Brands & Influencers
          </motion.div>
          
          <h1>
            {heroHeadline.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{ display: 'inline-block', marginRight: word === 'Collaborate.' ? 0 : '12px' }}
              >
                {word}{word === 'Collaborate.' && <br />}
              </motion.span>
            ))}
          </h1>

          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            The easiest way for brands to find the right influencers — and for creators to land paid collaborations.
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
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
          </motion.div>

          <motion.div 
            className="hero-stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <div className="stat-item">
              <strong>2,400+</strong>
              <span>Creators</span>
            </div>
            <div className="stat-item">
              <strong>₹12L+</strong>
              <span>Paid Out</span>
            </div>
            <div className="stat-item">
              <strong>850+</strong>
              <span>Brands</span>
            </div>
          </motion.div>
        </div>

        {/* Decorative background */}
        <div className="hero-bg">
          <div className="glow glow-1" />
          <div className="glow glow-2" />
          <div className="grid-overlay" />
        </div>
      </section>

      {/* ---- Footer ---- */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Collabr. Built with purpose.</p>
      </footer>
    </div>
  );
}
