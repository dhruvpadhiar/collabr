import { Tabs } from 'expo-router';
import { useTheme } from '../../src/context/ThemeContext';
import CustomTabBar from '../../src/components/CustomTabBar';

export default function TabsLayout() {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIconName: 'home',
          tabBarIconFamily: 'feather',
        }}
      />
      <Tabs.Screen
        name="campaigns"
        options={{
          title: 'Campaigns',
          tabBarIconName: 'bullhorn',
          tabBarIconFamily: 'material',
        }}
      />
      <Tabs.Screen
        name="bids"
        options={{
          title: 'Bids',
          tabBarIconName: 'clipboard-check-outline',
          tabBarIconFamily: 'material',
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',
          tabBarIconName: 'message-square',
          tabBarIconFamily: 'feather',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIconName: 'user',
          tabBarIconFamily: 'feather',
        }}
      />
    </Tabs>
  );
}
