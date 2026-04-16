import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { spacing } from '../../theme';

export default function MessagesScreen() {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Messages</Text>
        <Text style={[styles.sub, { color: colors.textSecondary }]}>Chat with your collab partners.</Text>
      </View>
      <View style={[styles.empty, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={{ color: colors.textMuted, fontSize: 14 }}>Real-time messaging coming soon.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.lg, paddingBottom: spacing.sm },
  title: { fontSize: 22, fontWeight: '700' },
  sub: { fontSize: 14, marginTop: 2 },
  empty: { margin: spacing.lg, borderRadius: 12, borderWidth: 1, padding: spacing.lg, alignItems: 'center' },
});
