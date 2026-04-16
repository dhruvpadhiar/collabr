import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useApi } from '../../hooks/useApi';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import api from '../../api';
import { spacing } from '../../theme';

export default function SubmitContentScreen() {
  const { colors } = useTheme();
  const { addToast } = useToast();
  const { data: bids, loading: bidsLoading } = useApi('/bids/mine', []);
  const accepted = bids?.filter((b) => b.status === 'accepted') || [];

  const [campaignId, setCampaignId] = useState('');
  const [contentLink, setContentLink] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!campaignId) return addToast('error', 'Please select a campaign');
    if (!contentLink.trim()) return addToast('error', 'Please provide a content link');
    setLoading(true);
    try {
      await api.post('/submissions', { campaignId, contentLink });
      addToast('success', 'Content submitted!');
      setContentLink('');
      setCampaignId('');
    } catch (err) {
      addToast('error', err.response?.data?.message || 'Submission failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Submit Content</Text>
      <Text style={[styles.sub, { color: colors.textSecondary }]}>Submit deliverables for an accepted campaign.</Text>

      {bidsLoading ? (
        <Text style={{ color: colors.textMuted }}>Loading accepted campaigns…</Text>
      ) : accepted.length === 0 ? (
        <View style={[styles.empty, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={{ color: colors.textMuted, fontSize: 14 }}>No accepted bids yet. Once a business accepts your bid, you can submit content here.</Text>
        </View>
      ) : (
        <>
          <Text style={[styles.label, { color: colors.text }]}>Campaign</Text>
          <View style={styles.chips}>
            {accepted.map((b) => (
              <View key={b.id} style={{ marginBottom: 8 }}>
                <Button
                  title={`${b.campaignTitle} — ${b.brandName}`}
                  onPress={() => setCampaignId(b.campaignId)}
                  variant={campaignId === b.campaignId ? 'primary' : 'outline'}
                  style={{ paddingVertical: 10 }}
                />
              </View>
            ))}
          </View>

          <Input label="Link to published post / reel" value={contentLink} onChangeText={setContentLink} placeholder="https://instagram.com/p/…" autoCapitalize="none" />
          <Button title="Submit Deliverables" onPress={handleSubmit} loading={loading} style={{ marginTop: spacing.sm }} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 4 },
  sub: { fontSize: 14, marginBottom: spacing.lg },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 8 },
  chips: { marginBottom: spacing.md },
  empty: { borderRadius: 12, borderWidth: 1, padding: spacing.lg },
});
