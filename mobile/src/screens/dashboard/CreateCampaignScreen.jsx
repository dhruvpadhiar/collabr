import { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import api from '../../api';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { spacing } from '../../theme';

const NICHES = ['Food','Travel','Beauty','Fashion','Fitness','Tech','Gaming','Music','Lifestyle','Education'];

export default function CreateCampaignScreen() {
  const { colors } = useTheme();
  const { addToast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [tags, setTags] = useState([]);
  const [form, setForm] = useState({ title:'', description:'', isBarterOnly:false, budgetMin:'', budgetMax:'', daysLeft:'' });

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const toggleTag = (t) => setTags((p) => p.includes(t) ? p.filter((x) => x !== t) : [...p, t]);

  const handleSubmit = async () => {
    if (!form.title || !form.description || !form.daysLeft) return addToast('error', 'Please fill in all required fields');
    if (form.description.length < 50) return addToast('error', 'Description must be at least 50 characters');
    setLoading(true);
    try {
      await api.post('/campaigns', { ...form, tags });
      addToast('success', 'Campaign published!');
      router.back();
    } catch (err) {
      addToast('error', err.response?.data?.message || 'Failed to create campaign');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Create Campaign</Text>
      <Text style={[styles.sub, { color: colors.textSecondary }]}>Post a new opportunity for influencers.</Text>

      <Input label="Campaign Title" value={form.title} onChangeText={(v) => set('title', v)} placeholder="e.g. Summer Menu Launch" />
      <Input label="Description (min 50 chars)" value={form.description} onChangeText={(v) => set('description', v)} placeholder="Detail what you need from the influencer…" multiline style={{ minHeight: 100 }} />

      <Text style={[styles.label, { color: colors.text }]}>Niche Tags</Text>
      <View style={styles.tagGrid}>
        {NICHES.map((t) => (
          <TouchableOpacity key={t} onPress={() => toggleTag(t)}
            style={[styles.chip, { borderColor: tags.includes(t) ? colors.primary : colors.border, backgroundColor: tags.includes(t) ? colors.primary : colors.surface }]}>
            <Text style={{ color: tags.includes(t) ? '#fff' : colors.textSecondary, fontSize: 13 }}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.switchRow, { borderColor: colors.border }]}>
        <Text style={[styles.switchLabel, { color: colors.text }]}>Barter-only campaign</Text>
        <Switch value={form.isBarterOnly} onValueChange={(v) => set('isBarterOnly', v)} trackColor={{ true: colors.primary }} />
      </View>

      {!form.isBarterOnly && (
        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <View style={{ flex: 1 }}>
            <Input label="Min Budget (₹)" value={form.budgetMin} onChangeText={(v) => set('budgetMin', v)} keyboardType="numeric" placeholder="5000" />
          </View>
          <View style={{ flex: 1 }}>
            <Input label="Max Budget (₹)" value={form.budgetMax} onChangeText={(v) => set('budgetMax', v)} keyboardType="numeric" placeholder="15000" />
          </View>
        </View>
      )}

      <Input label="Duration (days from now)" value={form.daysLeft} onChangeText={(v) => set('daysLeft', v)} keyboardType="numeric" placeholder="e.g. 7" />

      <Button title="Publish Campaign" onPress={handleSubmit} loading={loading} style={{ marginTop: spacing.sm }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 4 },
  sub: { fontSize: 14, marginBottom: spacing.lg },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 8 },
  tagGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: spacing.md },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderRadius: 8, padding: spacing.md, marginBottom: spacing.md },
  switchLabel: { fontWeight: '600', fontSize: 14 },
});
