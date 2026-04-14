import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import MobileNav from '../components/MobileNav';
import './DashboardLayout.css';

export default function DashboardLayout() {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const token = localStorage.getItem('collabr_token');
    if (!token) {
      navigate('/login');
      return;
    }
    setUserType(localStorage.getItem('collabr_userType') || 'influencer');

    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [navigate]);

  if (!userType) return null; // loading...

  // Mock user data for now
  const mockName = userType === 'influencer' ? 'Sarah Jenkins' : 'The Brew Room';
  const mockStat = userType === 'influencer' ? '4.9 ★ Rating' : '2 Active Campaigns';

  return (
    <div className="dashboard-layout">
      {!isMobile && (
        <Sidebar userType={userType} userName={mockName} userStat={mockStat} />
      )}
      
      <main className="dashboard-main">
        <div className="dashboard-content">
          <Outlet />
        </div>
      </main>

      {isMobile && <MobileNav userType={userType} />}
    </div>
  );
}
