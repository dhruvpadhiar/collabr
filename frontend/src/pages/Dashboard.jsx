import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BusinessDashboard from './business/BusinessDashboard';
import InfluencerDashboard from './influencer/InfluencerDashboard';

export default function Dashboard() {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('collabr_token');
    if (!token) {
      navigate('/login');
      return;
    }
    const storedType = localStorage.getItem('collabr_userType');
    setUserType(storedType);
  }, [navigate]);

  if (!userType) return null;

  return userType === 'business' ? <BusinessDashboard /> : <InfluencerDashboard />;
}
