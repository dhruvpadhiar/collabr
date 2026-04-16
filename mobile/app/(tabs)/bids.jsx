import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { getItem } from '../../src/storage';
import ReviewBidsScreen from '../../src/screens/dashboard/ReviewBidsScreen';
import MyBidsScreen from '../../src/screens/dashboard/MyBidsScreen';

export default function BidsTab() {
  const [userType, setUserType] = useState(null);

  useEffect(() => {
    getItem('collabr_userType').then((t) => setUserType(t || 'influencer'));
  }, []);

  if (!userType) return <View style={{ flex: 1 }}><ActivityIndicator style={{ flex: 1 }} color="#6c63ff" /></View>;

  return userType === 'business' ? <ReviewBidsScreen /> : <MyBidsScreen />;
}
