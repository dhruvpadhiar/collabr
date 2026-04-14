import { Link, useLocation } from 'react-router-dom';
import { Home, Briefcase, FileCheck, MessageSquare, User, LogOut } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import './Sidebar.css';

export default function Sidebar({ userType, userName, userStat }) {
  const location = useLocation();
  const isBusiness = userType === 'business';

  const influencerLinks = [
    { label: 'Dashboard', path: '/dashboard', icon: <Home size={20} /> },
    { label: 'Campaigns', path: '/dashboard/campaigns', icon: <Briefcase size={20} /> },
    { label: 'My Bids', path: '/dashboard/bids', icon: <FileCheck size={20} /> },
    { label: 'Messages', path: '/dashboard/messages', icon: <MessageSquare size={20} /> },
    { label: 'Profile', path: '/dashboard/profile', icon: <User size={20} /> },
  ];

  const businessLinks = [
    { label: 'Dashboard', path: '/dashboard', icon: <Home size={20} /> },
    { label: 'My Campaigns', path: '/dashboard/my-campaigns', icon: <Briefcase size={20} /> },
    { label: 'Review Bids', path: '/dashboard/review-bids', icon: <FileCheck size={20} /> },
    { label: 'Messages', path: '/dashboard/messages', icon: <MessageSquare size={20} /> },
    { label: 'Profile', path: '/dashboard/profile', icon: <User size={20} /> },
  ];

  const links = isBusiness ? businessLinks : influencerLinks;

  const handleLogout = () => {
    localStorage.removeItem('collabr_token');
    localStorage.removeItem('collabr_userType');
    window.location.href = '/login';
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <Link to="/dashboard" className="logo">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="8" fill="var(--color-primary)" />
            <path d="M8 14c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            <circle cx="14" cy="14" r="2" fill="#fff" />
          </svg>
          <span>Collabr</span>
        </Link>
        <ThemeToggle />
      </div>

      <div className="sidebar-user">
        <div className="user-avatar">
          {userName?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div className="user-info">
          <h3 className="user-name">{userName || 'User Name'}</h3>
          <p className="user-stat">{userStat || 'New Account'}</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`sidebar-link ${location.pathname === link.path ? 'active' : ''}`}
          >
            {link.icon}
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-link logout-btn" onClick={handleLogout}>
          <LogOut size={20} />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
}
