import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { getItem, deleteItem } from '../../storage';
import { useTheme } from '../../context/ThemeContext';
import { useApi } from '../../hooks/useApi';
import { spacing, radius } from '../../theme';

export default function ProfileScreen() {
  const { colors, isDark, toggle } = useTheme();
  const router = useRouter();
  const { data: user } = useApi('/me');

  const handleLogout = async () => {
    await deleteItem('collabr_token');
    await deleteItem('collabr_userType');
    router.replace('/login');
  };

  const name = user?.fullName || user?.businessName || 'User';
  const detail = user?.followerRange || user?.businessCategory || '';

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Profile</Text>
      </View>

      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={[styles.avatar, { backgroundColor: colors.primary + '33' }]}>
          <Text style={[styles.avatarText, { color: colors.primary }]}>{name.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={[styles.name, { color: colors.text }]}>{name}</Text>
        {detail ? <Text style={[styles.detail, { color: colors.textSecondary }]}>{detail}</Text> : null}
        {user?.email ? <Text style={[styles.email, { color: colors.textMuted }]}>{user.email}</Text> : null}
      </View>

      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <TouchableOpacity style={styles.row} onPress={toggle}>
          <Text style={[styles.rowText, { color: colors.text }]}>Theme</Text>
          <Text style={{ color: colors.textSecondary, fontSize: 14 }}>{isDark ? 'Dark' : 'Light'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={[styles.logoutBtn, { borderColor: colors.error }]} onPress={handleLogout}>
        <Text style={[styles.logoutText, { color: colors.error }]}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.lg, paddingBottom: spacing.sm },
  title: { fontSize: 22, fontWeight: '700' },
  card: { margin: spacing.lg, borderRadius: radius.md, borderWidth: 1, padding: spacing.lg, alignItems: 'center' },
  avatar: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md },
  avatarText: { fontSize: 28, fontWeight: '700' },
  name: { fontSize: 20, fontWeight: '700', marginBottom: 4 },
  detail: { fontSize: 14, marginBottom: 2 },
  email: { fontSize: 13 },
  section: { marginHorizontal: spacing.lg, borderRadius: radius.md, borderWidth: 1, overflow: 'hidden' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.md },
  rowText: { fontWeight: '600', fontSize: 15 },
  logoutBtn: { margin: spacing.lg, borderWidth: 1.5, borderRadius: radius.sm, padding: 14, alignItems: 'center' },
  logoutText: { fontWeight: '700', fontSize: 15 },
});
