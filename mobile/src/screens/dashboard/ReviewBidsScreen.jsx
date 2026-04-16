import { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useApi } from '../../hooks/useApi';
import { useToast } from '../../context/ToastContext';
import BidCard from '../../components/BidCard';
import Skeleton from '../../components/Skeleton';
import api from '../../api';
import { spacing, radius } from '../../theme';

export default function ReviewBidsScreen() {
  const { colors } = useTheme();
  const { addToast } = useToast();
  const { data: bids, loading, error, refetch } = useApi('/bids/all', []);
  const [processing, setProcessing] = useState(null);

  const handleAction = async (id, status) => {
    setProcessing(id);
    try {
      await api.patch(`/bids/${id}`, { status });
      addToast('success', status === 'accepted' ? 'Bid accepted!' : 'Bid declined');
      refetch();
    } catch (err) {
      addToast('error', err.response?.data?.message || 'Action failed');
    } finally {
      setProcessing(null);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Review Bids</Text>
        <Text style={[styles.sub, { color: colors.textSecondary }]}>Accept or decline influencer proposals.</Text>
      </View>

      {error && <Text style={[styles.error, { color: colors.error }]}>{error}</Text>}

      {loading ? (
        <View style={{ padding: spacing.lg, gap: spacing.md }}>
          {[1,2].map((i) => <Skeleton key={i} height={160} style={{ borderRadius: radius.md }} />)}
        </View>
      ) : (
        <FlatList
          data={bids}
          keyExtractor={(b) => b.id}
          contentContainerStyle={{ padding: spacing.lg }}
          renderItem={({ item }) => (
            <BidCard bid={item} onAccept={(id) => handleAction(id, 'accepted')} onDecline={(id) => handleAction(id, 'declined')} disabled={processing === item.id} />
          )}
          ListEmptyComponent={<Text style={[styles.empty, { color: colors.textMuted }]}>No pending bids to review.</Text>}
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
  empty: { textAlign: 'center', marginTop: 40, fontSize: 14 },
});
