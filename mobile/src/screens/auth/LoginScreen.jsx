import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import api from '../../api';
import { getItem, setItem } from '../../storage';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import OtpInput from '../../components/OtpInput';
import { radius, spacing } from '../../theme';

export default function LoginScreen() {
  const { colors } = useTheme();
  const { addToast } = useToast();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState('business');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [otpData, setOtpData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const handleLogin = async () => {
    if (!identifier.trim() || password.length < 6) {
      return addToast('error', 'Please fill in all fields correctly');
    }
    setLoading(true);
    try {
      const payload = { password, userType };
      if (identifier.includes('@')) payload.email = identifier;
      else payload.phone = identifier;
      const { data } = await api.post('/auth/login', payload);
      setOtpData(data.data);
      setStep(2);
      setCooldown(30);
    } catch (err) {
      addToast('error', err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (code) => {
    const c = code || otp;
    if (c.length !== 6) return addToast('error', 'Enter the 6-digit OTP');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/verify-otp', { otp: c, userId: otpData.userId, userType: otpData.userType });
      await setItem('collabr_token', data.token);
      await setItem('collabr_userType', data.userType);
      router.replace('/(tabs)');
    } catch (err) {
      addToast('error', err.response?.data?.message || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      await api.post('/auth/resend-otp', { userId: otpData.userId, userType: otpData.userType });
      setCooldown(30);
      setOtp('');
      addToast('success', 'OTP resent');
    } catch (err) {
      addToast('error', err.response?.data?.message || 'Failed to resend');
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Text style={[styles.logo, { color: colors.primary }]}>Collabr</Text>
      <Text style={[styles.title, { color: colors.text }]}>{step === 1 ? 'Welcome Back' : 'Verify OTP'}</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        {step === 1 ? 'Log in to your account.' : `Enter the code sent to ${otpData?.otpSentTo}`}
      </Text>

      {step === 1 && (
        <>
          <View style={[styles.toggle, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder }]}>
            {['business', 'influencer'].map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.toggleBtn, userType === t && { backgroundColor: colors.surface }]}
                onPress={() => setUserType(t)}
              >
                <Text style={[styles.toggleText, { color: userType === t ? colors.text : colors.textSecondary }]}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Input label={userType === 'business' ? 'Email' : 'Email or Phone'} value={identifier} onChangeText={setIdentifier} autoCapitalize="none" keyboardType="email-address" placeholder={userType === 'business' ? 'you@business.com' : 'Email or phone'} />
          <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry placeholder="Min. 6 characters" />
          <Button title="Log In" onPress={handleLogin} loading={loading} style={{ marginTop: 8 }} />
        </>
      )}

      {step === 2 && (
        <>
          <OtpInput value={otp} onChange={setOtp} onComplete={handleVerify} />
          <Button title="Verify & Log In" onPress={() => handleVerify()} loading={loading} disabled={otp.length !== 6} />
          <TouchableOpacity onPress={handleResend} disabled={cooldown > 0} style={{ marginTop: 16, alignItems: 'center' }}>
            <Text style={{ color: cooldown > 0 ? colors.textMuted : colors.primary, fontWeight: '600' }}>
              {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP'}
            </Text>
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity onPress={() => router.push('/signup-business')} style={{ marginTop: 24, alignItems: 'center' }}>
        <Text style={{ color: colors.textSecondary, fontSize: 14 }}>
          Don't have an account? <Text style={{ color: colors.primary, fontWeight: '600' }}>Sign up</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingTop: 60 },
  logo: { fontSize: 22, fontWeight: '800', marginBottom: spacing.lg },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 6 },
  subtitle: { fontSize: 15, marginBottom: spacing.lg },
  toggle: { flexDirection: 'row', borderWidth: 1, borderRadius: radius.sm, padding: 4, marginBottom: spacing.lg },
  toggleBtn: { flex: 1, paddingVertical: 10, borderRadius: 4, alignItems: 'center' },
  toggleText: { fontWeight: '600', fontSize: 14 },
});
