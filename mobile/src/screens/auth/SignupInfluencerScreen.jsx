import { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import api from '../../api';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { spacing } from '../../theme';

const NICHES = ['Food','Travel','Beauty','Fashion','Fitness','Tech','Gaming','Music','Lifestyle','Education'];
const RANGES = ['1K - 5K','5K - 10K','10K - 25K','25K - 50K','50K - 100K','100K - 250K','250K - 500K','500K - 1M','1M+'];

export default function SignupInfluencerScreen() {
  const { colors } = useTheme();
  const { addToast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [tags, setTags] = useState([]);
  const [form, setForm] = useState({ fullName:'', city:'', socialPlatform:'', socialAccountLink:'', followerRange:'', baseRate:'', email:'', phone:'', password:'' });

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const toggleTag = (t) => setTags((p) => p.includes(t) ? p.filter((x) => x !== t) : p.length < 3 ? [...p, t] : p);

  const handleSubmit = async () => {
    if (tags.length === 0) return addToast('error', 'Select at least one niche tag');
    if (!form.fullName || !form.city || !form.socialPlatform || !form.socialAccountLink || !form.followerRange || !form.email || !form.phone || !form.password) {
      return addToast('error', 'Please fill in all required fields');
    }
    setLoading(true);
    try {
      await api.post('/auth/signup/influencer', { ...form, nicheTags: tags, baseRate: Number(form.baseRate) });
      addToast('success', 'Account created! Please log in.');
      router.replace('/login');
    } catch (err) {
      addToast('error', err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Influencer Sign Up</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Join and start landing paid collaborations.</Text>

      <Input label="Full Name" value={form.fullName} onChangeText={(v) => set('fullName', v)} placeholder="Jane Doe" />
      <Input label="City" value={form.city} onChangeText={(v) => set('city', v)} placeholder="Delhi" />
      <Input label="Social Platform" value={form.socialPlatform} onChangeText={(v) => set('socialPlatform', v)} placeholder="Instagram" />
      <Input label="Account Link" value={form.socialAccountLink} onChangeText={(v) => set('socialAccountLink', v)} autoCapitalize="none" placeholder="https://instagram.com/…" />

      <Text style={[styles.label, { color: colors.text }]}>Niche Tags (pick 1–3)</Text>
      <View style={styles.tagGrid}>
        {NICHES.map((t) => (
          <TouchableOpacity key={t} onPress={() => toggleTag(t)}
            style={[styles.chip, { borderColor: tags.includes(t) ? colors.primary : colors.border, backgroundColor: tags.includes(t) ? colors.primary : colors.surface }]}>
            <Text style={{ color: tags.includes(t) ? '#fff' : colors.textSecondary, fontSize: 13, fontWeight: '500' }}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={[styles.label, { color: colors.text }]}>Follower Range</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: spacing.md }}>
        {RANGES.map((r) => (
          <TouchableOpacity key={r} onPress={() => set('followerRange', r)}
            style={[styles.chip, { borderColor: form.followerRange === r ? colors.primary : colors.border, backgroundColor: form.followerRange === r ? colors.primary : colors.surface }]}>
            <Text style={{ color: form.followerRange === r ? '#fff' : colors.textSecondary, fontSize: 13 }}>{r}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Input label="Base Rate (₹ / post)" value={form.baseRate} onChangeText={(v) => set('baseRate', v)} keyboardType="numeric" placeholder="0 = barter only" />
      <Input label="Email" value={form.email} onChangeText={(v) => set('email', v)} keyboardType="email-address" autoCapitalize="none" placeholder="you@email.com" />
      <Input label="Phone" value={form.phone} onChangeText={(v) => set('phone', v)} keyboardType="phone-pad" placeholder="+91 98765 43210" />
      <Input label="Password" value={form.password} onChangeText={(v) => set('password', v)} secureTextEntry placeholder="Min. 6 characters" />

      <Button title="Create Account" onPress={handleSubmit} loading={loading} style={{ marginTop: 8 }} />

      <TouchableOpacity onPress={() => router.push('/login')} style={{ marginTop: 20, alignItems: 'center' }}>
        <Text style={{ color: colors.textSecondary, fontSize: 14 }}>
          Already have an account? <Text style={{ color: colors.primary, fontWeight: '600' }}>Log in</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingTop: 60 },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 6 },
  subtitle: { fontSize: 14, marginBottom: spacing.lg },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 8 },
  tagGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: spacing.md },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, marginRight: 4, marginBottom: 4 },
});
