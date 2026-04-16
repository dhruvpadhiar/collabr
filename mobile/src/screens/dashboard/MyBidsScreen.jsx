import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useApi } from '../../hooks/useApi';
import Skeleton from '../../components/Skeleton';
import { spacing, radius } from '../../theme';

const STATUS_COLOR = { pending: '#f59e0b', accepted: '#22c55e', declined: '#ef4444' };

export default function MyBidsScreen() {
  const { colors } = useTheme();
  const { data: bids, loading, error } = useApi('/bids/mine', []);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>My Bids</Text>
        <Text style={[styles.sub, { color: colors.textSecondary }]}>Track your submitted proposals.</Text>
      </View>

      {error && <Text style={[styles.error, { color: colors.error }]}>{error}</Text>}

      {loading ? (
        <View style={{ padding: spacing.lg, gap: spacing.md }}>
          {[1,2,3].map((i) => <Skeleton key={i} height={100} style={{ borderRadius: radius.md }} />)}
        </View>
      ) : (
        <FlatList
          data={bids}
          keyExtractor={(b) => b.id}
          contentContainerStyle={{ padding: spacing.lg }}
          renderItem={({ item: b }) => (
            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.campaign, { color: colors.text }]}>{b.campaignTitle}</Text>
                  <Text style={[styles.brand, { color: colors.textSecondary }]}>{b.brandName} · {b.city}</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: STATUS_COLOR[b.status] + '22' }]}>
                  <Text style={[styles.badgeText, { color: STATUS_COLOR[b.status] }]}>{b.status}</Text>
                </View>
              </View>
              <Text style={[styles.message, { color: colors.textSecondary }]} numberOfLines={2}>{b.message}</Text>
              <Text style={[styles.amount, { color: colors.success }]}>
                {b.amount === 0 ? 'Barter' : `₹${b.amount?.toLocaleString('en-IN')}`}
              </Text>
            </View>
          )}
          ListEmptyComponent={<Text style={[styles.empty, { color: colors.textMuted }]}>No bids yet. Head to Campaign Feed!</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.lg, paddingBottom: spacing.sm },
  title: { fontSize: 22, fontWeight: '700' },
  sub: { fontSize: 14, marginTop: 2 },
  error: { margin: spacing.lg, fontSize: 14 },
  card: { borderRadius: radius.md, borderWidth: 1, padding: spacing.md, marginBottom: spacing.md },
  row: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.sm },
  campaign: { fontWeight: '600', fontSize: 15 },
  brand: { fontSize: 12, marginTop: 2 },
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  badgeText: { fontSize: 11, fontWeight: '700', textTransform: 'capitalize' },
  message: { fontSize: 13, marginBottom: spacing.sm },
  amount: { fontWeight: '700', fontSize: 14 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 14 },
});
