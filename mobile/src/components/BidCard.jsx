import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { radius, spacing } from '../theme';

export default function BidCard({ bid, onAccept, onDecline, disabled }) {
  const { colors } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: colors.primary + '33' }]}>
          <Text style={[styles.avatarText, { color: colors.primary }]}>
            {bid.influencerName?.charAt(0)}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.name, { color: colors.text }]}>{bid.influencerName}</Text>
          <Text style={[styles.meta, { color: colors.textMuted }]}>{bid.followers} · {bid.nicheTags?.join(', ')}</Text>
        </View>
        <Text style={[styles.amount, { color: colors.success }]}>
          {bid.amount === 0 ? 'Barter' : `₹${bid.amount?.toLocaleString('en-IN')}`}
        </Text>
      </View>

      {bid.campaignTitle && (
        <Text style={[styles.campaignTitle, { color: colors.textSecondary }]}>
          Campaign: {bid.campaignTitle}
        </Text>
      )}

      <Text style={[styles.message, { color: colors.textSecondary }]}>"{bid.message}"</Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.btn, styles.declineBtn, { borderColor: colors.border }]}
          onPress={() => onDecline && onDecline(bid.id)}
          disabled={disabled}
        >
          <Text style={[styles.declineText, { color: colors.textSecondary }]}>Decline</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, styles.acceptBtn, { backgroundColor: colors.primary }]}
          onPress={() => onAccept && onAccept(bid.id)}
          disabled={disabled}
        >
          <Text style={styles.acceptText}>Accept</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.md, borderWidth: 1, padding: spacing.md, marginBottom: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  avatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontWeight: '700', fontSize: 16 },
  name: { fontWeight: '600', fontSize: 14 },
  meta: { fontSize: 12, marginTop: 2 },
  amount: { fontWeight: '700', fontSize: 15 },
  campaignTitle: { fontSize: 12, marginBottom: 6 },
  message: { fontSize: 13, fontStyle: 'italic', lineHeight: 18, marginBottom: spacing.md },
  actions: { flexDirection: 'row', gap: spacing.sm },
  btn: { flex: 1, paddingVertical: 10, borderRadius: radius.sm, alignItems: 'center' },
  declineBtn: { borderWidth: 1 },
  acceptBtn: {},
  declineText: { fontWeight: '600', fontSize: 14 },
  acceptText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
