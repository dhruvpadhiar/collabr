import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('collabr_token');
    if (!token) {
      navigate('/login');
      return;
    }
    setUserType(localStorage.getItem('collabr_userType') || '');
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('collabr_token');
    localStorage.removeItem('collabr_userType');
    navigate('/');
  };

  return (
    <div className="dashboard">
      <nav className="dash-nav">
        <Link to="/" className="logo">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="8" fill="#7c5cfc" />
            <path d="M8 14c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="14" cy="14" r="2" fill="#fff" />
          </svg>
          <span>Collabr</span>
        </Link>
        <button className="btn btn-outline logout-btn" onClick={handleLogout}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Log out
        </button>
      </nav>

      <main className="dash-main">
        <div className="dash-card">
          <div className="dash-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h1>You're logged in!</h1>
          <p className="dash-meta">
            Account type: <strong>{userType === 'business' ? 'Business' : 'Influencer'}</strong>
          </p>
          <p className="dash-desc">
            Authentication is working end-to-end. This is a placeholder dashboard — the real thing is coming soon.
          </p>
        </div>
      </main>
    </div>
  );
}
