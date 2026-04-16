import { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import api from '../../api';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { spacing, radius } from '../../theme';

const CATEGORIES = ['Restaurant/Cafe','Cloud Kitchen','Event/Concert','D2C Brand','App/SaaS','Gym/Wellness','Retail/Salon','Real Estate','EdTech','Other'];
const FOOD_CATS = ['Restaurant/Cafe', 'Cloud Kitchen'];

export default function SignupBusinessScreen() {
  const { colors } = useTheme();
  const { addToast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ businessName:'', businessCategory:'', city:'', phone:'', email:'', password:'', verificationValue:'' });

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const isFoodCat = FOOD_CATS.includes(form.businessCategory);

  const handleSubmit = async () => {
    if (!form.businessName || !form.businessCategory || !form.city || !form.phone || !form.email || !form.password || !form.verificationValue) {
      return addToast('error', 'Please fill in all required fields');
    }
    setLoading(true);
    try {
      await api.post('/auth/signup/business', {
        ...form,
        verificationDocument: { type: isFoodCat ? 'fssai' : 'gst', value: form.verificationValue },
      });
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
      <Text style={[styles.title, { color: colors.text }]}>Business Sign Up</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>List your brand and start discovering creators.</Text>

      <Input label="Business Name" value={form.businessName} onChangeText={(v) => set('businessName', v)} placeholder="Acme Inc." />
      <Input label="City" value={form.city} onChangeText={(v) => set('city', v)} placeholder="Mumbai" />

      <Text style={[styles.label, { color: colors.text }]}>Category</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: spacing.md }}>
        {CATEGORIES.map((c) => (
          <TouchableOpacity key={c} onPress={() => set('businessCategory', c)}
            style={[styles.chip, { borderColor: form.businessCategory === c ? colors.primary : colors.border, backgroundColor: form.businessCategory === c ? colors.primary : colors.surface }]}>
            <Text style={{ color: form.businessCategory === c ? '#fff' : colors.textSecondary, fontSize: 13, fontWeight: '500' }}>{c}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Input label="Phone" value={form.phone} onChangeText={(v) => set('phone', v)} keyboardType="phone-pad" placeholder="+91 98765 43210" />
      <Input label="Email" value={form.email} onChangeText={(v) => set('email', v)} keyboardType="email-address" autoCapitalize="none" placeholder="you@business.com" />
      <Input label="Password" value={form.password} onChangeText={(v) => set('password', v)} secureTextEntry placeholder="Min. 6 characters" />

      {form.businessCategory ? (
        <Input label={isFoodCat ? 'FSSAI Certificate URL' : 'GST Number'} value={form.verificationValue} onChangeText={(v) => set('verificationValue', v)} placeholder={isFoodCat ? 'https://…' : '22AAAAA0000A1Z5'} />
      ) : null}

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
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, marginRight: 8 },
});
