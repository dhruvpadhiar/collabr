import { useRef, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Megaphone, FileCheck, MessageSquare, User } from 'lucide-react';
import './MobileNav.css';

export default function MobileNav({ userType }) {
  const location = useLocation();
  const isBusiness = userType === 'business';
  const navRef = useRef(null);
  const [indicatorStyle, setIndicatorStyle] = useState({});

  // 5 fixed tabs — only the path changes based on user type
  const links = [
    { label: 'HOME', path: '/dashboard', icon: Home },
    {
      label: 'CAMPAIGNS',
      path: isBusiness ? '/dashboard/my-campaigns' : '/dashboard/campaigns',
      icon: Megaphone,
    },
    {
      label: 'BIDS',
      path: isBusiness ? '/dashboard/review-bids' : '/dashboard/bids',
      icon: FileCheck,
    },
    { label: 'MESSAGES', path: '/dashboard/messages', icon: MessageSquare },
    { label: 'PROFILE', path: '/dashboard/profile', icon: User },
  ];

  // Find active index
  const activeIndex = links.findIndex((link) => location.pathname === link.path);

  // Update the sliding indicator position
  useEffect(() => {
    if (navRef.current && activeIndex >= 0) {
      const navItems = navRef.current.querySelectorAll('.mobile-nav-item');
      const activeItem = navItems[activeIndex];
      if (activeItem) {
        const navRect = navRef.current.getBoundingClientRect();
        const itemRect = activeItem.getBoundingClientRect();
        setIndicatorStyle({
          left: itemRect.left - navRect.left + (itemRect.width - 56) / 2,
          width: 56,
        });
      }
    }
  }, [activeIndex]);

  return (
    <nav className="mobile-nav" ref={navRef}>
      {/* Sliding active background indicator */}
      {activeIndex >= 0 && (
        <div
          className="mobile-nav-indicator"
          style={{
            left: `${indicatorStyle.left}px`,
            width: `${indicatorStyle.width}px`,
          }}
        />
      )}

      {links.map((link, index) => {
        const isActive = index === activeIndex;
        const IconComponent = link.icon;
        return (
          <Link
            key={link.path}
            to={link.path}
            className={`mobile-nav-item ${isActive ? 'active' : ''}`}
            id={`nav-${link.label.toLowerCase()}`}
          >
            <div className="icon-wrapper">
              <IconComponent size={20} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className="label">{link.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
