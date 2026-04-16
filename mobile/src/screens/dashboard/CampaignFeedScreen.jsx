import { useState } from 'react';
import { View, Text, FlatList, ScrollView, TouchableOpacity, Modal, StyleSheet, TextInput } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useApi } from '../../hooks/useApi';
import { useToast } from '../../context/ToastContext';
import CampaignCard from '../../components/CampaignCard';
import Skeleton from '../../components/Skeleton';
import Button from '../../components/Button';
import Input from '../../components/Input';
import api from '../../api';
import { spacing, radius } from '../../theme';

const NICHES = ['All','Food','Beauty','Travel','Fitness','Fashion','Tech','Gaming','Music','Lifestyle','Education'];

export default function CampaignFeedScreen() {
  const { colors } = useTheme();
  const { addToast } = useToast();
  const [niche, setNiche] = useState('All');
  const [selected, setSelected] = useState(null);
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [bidLoading, setBidLoading] = useState(false);

  const url = niche === 'All' ? '/campaigns' : `/campaigns?niche=${niche}`;
  const { data: campaigns, loading, error } = useApi(url, []);

  const submitBid = async () => {
    if (!message.trim()) return addToast('error', 'Please add a pitch message');
    setBidLoading(true);
    try {
      await api.post('/bids', { campaignId: selected.id, amount: Number(amount), message });
      addToast('success', 'Bid submitted!');
      setSelected(null);
      setAmount('');
      setMessage('');
    } catch (err) {
      addToast('error', err.response?.data?.message || 'Failed to submit bid');
    } finally {
      setBidLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Campaign Feed</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: spacing.sm }}>
          {NICHES.map((n) => (
            <TouchableOpacity key={n} onPress={() => setNiche(n)}
              style={[styles.chip, { borderColor: niche === n ? colors.primary : colors.border, backgroundColor: niche === n ? colors.primary : colors.surface }]}>
              <Text style={{ color: niche === n ? '#fff' : colors.textSecondary, fontSize: 13, fontWeight: '500' }}>{n}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {error && <Text style={[styles.error, { color: colors.error }]}>{error}</Text>}

      {loading ? (
        <View style={{ padding: spacing.lg, gap: spacing.md }}>
          {[1,2,3].map((i) => <Skeleton key={i} height={140} style={{ borderRadius: radius.md }} />)}
        </View>
      ) : (
        <FlatList
          data={campaigns}
          keyExtractor={(c) => c.id}
          contentContainerStyle={{ padding: spacing.lg }}
          renderItem={({ item }) => <CampaignCard campaign={item} onPress={setSelected} />}
          ListEmptyComponent={<Text style={[styles.empty, { color: colors.textMuted }]}>No campaigns found.</Text>}
        />
      )}

      {/* Bid Modal */}
      <Modal visible={!!selected} transparent animationType="slide" onRequestClose={() => setSelected(null)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.surface }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Place a Bid</Text>
            <Text style={[styles.modalSub, { color: colors.textSecondary }]}>{selected?.title} · {selected?.brandName}</Text>

            {!selected?.isBarterOnly && (
              <Input label={`Bid Amount (₹${selected?.budgetMin?.toLocaleString() ?? '0'} – ₹${selected?.budgetMax?.toLocaleString() ?? '0'})`} value={amount} onChangeText={setAmount} keyboardType="numeric" placeholder="Enter your bid" />
            )}
            <Input label="Your Pitch" value={message} onChangeText={setMessage} placeholder="Tell the brand why you're the right fit…" multiline style={{ minHeight: 80 }} />

            <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm }}>
              <Button title="Submit Bid" onPress={submitBid} loading={bidLoading} style={{ flex: 1 }} />
              <Button title="Cancel" onPress={() => setSelected(null)} variant="outline" style={{ flex: 1 }} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.lg, paddingBottom: spacing.sm },
  title: { fontSize: 22, fontWeight: '700' },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1, marginRight: 8 },
  error: { margin: spacing.lg, fontSize: 14 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 14 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modalCard: { borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: spacing.lg, paddingBottom: 40 },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 4 },
  modalSub: { fontSize: 13, marginBottom: spacing.lg },
});
