import { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useApi } from '../../hooks/useApi';
import { useToast } from '../../context/ToastContext';
import Skeleton from '../../components/Skeleton';
import api from '../../api';
import { spacing, radius } from '../../theme';

export default function ContentApprovalScreen() {
  const { colors } = useTheme();
  const { addToast } = useToast();
  const { data: submissions, loading, error, refetch } = useApi('/submissions/pending', []);
  const [processing, setProcessing] = useState(null);

  const handleAction = async (id, status) => {
    setProcessing(id);
    try {
      await api.patch(`/submissions/${id}`, { status });
      addToast('success', status === 'approved' ? 'Content approved!' : 'Content rejected');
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
        <Text style={[styles.title, { color: colors.text }]}>Content Approval</Text>
        <Text style={[styles.sub, { color: colors.textSecondary }]}>Review submitted deliverables.</Text>
      </View>

      {error && <Text style={[styles.error, { color: colors.error }]}>{error}</Text>}

      {loading ? (
        <View style={{ padding: spacing.lg, gap: spacing.md }}>
          {[1,2].map((i) => <Skeleton key={i} height={120} style={{ borderRadius: radius.md }} />)}
        </View>
      ) : (
        <FlatList
          data={submissions}
          keyExtractor={(s) => s.id}
          contentContainerStyle={{ padding: spacing.lg }}
          renderItem={({ item: s }) => (
            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.campaign, { color: colors.text }]}>{s.campaignTitle}</Text>
              <Text style={[styles.influencer, { color: colors.textSecondary }]}>by {s.influencerName}</Text>
              {s.contentLink && (
                <TouchableOpacity onPress={() => {
                  const url = s.contentLink;
                  if (url.startsWith('http://') || url.startsWith('https://')) {
                    Linking.openURL(url);
                  }
                }} style={{ marginVertical: spacing.sm }}>
                  <Text style={{ color: colors.primary, fontSize: 13, fontWeight: '600' }}>View submitted content →</Text>
                </TouchableOpacity>
              )}
              <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm }}>
                <TouchableOpacity style={[styles.btn, { backgroundColor: colors.primary }]} onPress={() => handleAction(s.id, 'approved')} disabled={processing === s.id}>
                  <Text style={styles.btnText}>Approve</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btn, { borderWidth: 1, borderColor: colors.border }]} onPress={() => handleAction(s.id, 'rejected')} disabled={processing === s.id}>
                  <Text style={[styles.btnText, { color: colors.textSecondary }]}>Reject</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
          ListEmptyComponent={<Text style={[styles.empty, { color: colors.textMuted }]}>No deliverables pending approval.</Text>}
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
  campaign: { fontWeight: '700', fontSize: 15 },
  influencer: { fontSize: 13, marginTop: 2 },
  btn: { flex: 1, paddingVertical: 10, borderRadius: radius.sm, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 14 },
});
