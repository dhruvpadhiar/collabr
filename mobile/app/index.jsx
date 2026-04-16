import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { getItem } from '../src/storage';
import { View, ActivityIndicator } from 'react-native';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    getItem('collabr_token').then((token) => {
      if (token) router.replace('/(tabs)');
      else router.replace('/login');
    });
  }, []);

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0a0a0f' }}>
      <ActivityIndicator color="#6c63ff" size="large" />
    </View>
  );
}
