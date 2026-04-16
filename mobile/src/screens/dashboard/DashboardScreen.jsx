import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useApi } from '../../hooks/useApi';
import StatCard from '../../components/StatCard';
import { spacing } from '../../theme';
import { Feather } from '@expo/vector-icons';
import { getItem } from '../../storage';
import { useEffect, useState } from 'react';

export default function DashboardScreen() {
  const { colors } = useTheme();
  const [userType, setUserType] = useState('');
  const { data: user } = useApi('/me');
  const { data: bidStats } = useApi('/bids/stats', { activeBids: 0, completedCollabs: 0 });
  const { data: campaignStats } = useApi('/campaigns/stats', { activeCampaigns: 0, completedCampaigns: 0 });
  const { data: allBids } = useApi('/bids/all', []);

  useEffect(() => {
    getItem('collabr_userType').then(setUserType);
  }, []);

  const isBusiness = userType === 'business';
  const name = isBusiness ? user?.businessName : user?.fullName;
  const firstName = name?.split(' ')[0] ?? '';

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Text style={[styles.greeting, { color: colors.text }]}>
        Welcome back{firstName ? `, ${firstName}` : ''}!
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary }]}>Here's your overview.</Text>

      <View style={styles.grid}>
        {isBusiness ? (
          <>
            <StatCard title="Active Campaigns" value={String(campaignStats?.activeCampaigns ?? 0)} type="primary" icon={<Feather name="briefcase" size={16} color={colors.primary} />} />
            <StatCard title="Pending Bids" value={String(allBids?.length ?? 0)} type="warning" icon={<Feather name="clock" size={16} color={colors.warning} />} />
          </>
        ) : (
          <>
            <StatCard title="Active Bids" value={String(bidStats?.activeBids ?? 0)} type="primary" icon={<Feather name="activity" size={16} color={colors.primary} />} />
            <StatCard title="Completed" value={String(bidStats?.completedCollabs ?? 0)} type="success" icon={<Feather name="check-circle" size={16} color={colors.success} />} />
          </>
        )}
      </View>

      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>Recent Activity</Text>
        <Text style={[styles.empty, { color: colors.textMuted }]}>
          {isBusiness
            ? allBids?.length > 0 ? `${allBids.length} bid(s) waiting for review.` : 'No pending actions.'
            : 'No recent activity yet. Start bidding on campaigns!'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingTop: 60 },
  greeting: { fontSize: 24, fontWeight: '700', marginBottom: 4 },
  sub: { fontSize: 14, marginBottom: spacing.lg },
  grid: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg },
  card: { borderRadius: 12, borderWidth: 1, padding: spacing.md },
  cardTitle: { fontWeight: '700', fontSize: 16, marginBottom: spacing.sm },
  empty: { fontSize: 14 },
});
