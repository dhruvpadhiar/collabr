import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { radius, spacing } from '../theme';

export default function CampaignCard({ campaign, onPress }) {
  const { colors } = useTheme();
  const isUrgent = campaign.daysLeft <= 3;

  const budget = campaign.isBarterOnly
    ? 'Barter Only'
    : `₹${campaign.budgetMin?.toLocaleString('en-IN')} – ₹${campaign.budgetMax?.toLocaleString('en-IN')}`;

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
      onPress={() => onPress && onPress(campaign)}
      activeOpacity={0.85}
    >
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: colors.primary + '33' }]}>
          <Text style={[styles.avatarText, { color: colors.primary }]}>
            {campaign.brandName?.charAt(0)}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Text style={[styles.brandName, { color: colors.text }]}>{campaign.brandName}</Text>
            {campaign.isVerified && (
              <Text style={{ color: colors.primary, fontSize: 12 }}>✓</Text>
            )}
          </View>
          <Text style={[styles.city, { color: colors.textMuted }]}>{campaign.city}</Text>
        </View>
        {campaign.isBarterOnly && (
          <View style={[styles.barterBadge, { backgroundColor: colors.warning + '22' }]}>
            <Text style={[styles.barterText, { color: colors.warning }]}>Barter</Text>
          </View>
        )}
      </View>

      <Text style={[styles.title, { color: colors.text }]}>{campaign.title}</Text>
      <Text style={[styles.desc, { color: colors.textSecondary }]} numberOfLines={2}>
        {campaign.description}
      </Text>

      <View style={styles.tags}>
        {campaign.tags?.map((tag, i) => (
          <View key={i} style={[styles.tag, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
            <Text style={[styles.tagText, { color: colors.textSecondary }]}>{tag}</Text>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={[styles.budget, { color: colors.success }]}>{budget}</Text>
        <Text style={[styles.deadline, { color: isUrgent ? colors.warning : colors.textMuted }]}>
          Ends in {campaign.daysLeft}d
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.md, borderWidth: 1, padding: spacing.md, marginBottom: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  avatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontWeight: '700', fontSize: 16 },
  brandName: { fontWeight: '600', fontSize: 14 },
  city: { fontSize: 12, marginTop: 1 },
  barterBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  barterText: { fontSize: 11, fontWeight: '600' },
  title: { fontWeight: '700', fontSize: 15, marginBottom: 4 },
  desc: { fontSize: 13, lineHeight: 18, marginBottom: spacing.sm },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: spacing.sm },
  tag: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20, borderWidth: 1 },
  tagText: { fontSize: 11, fontWeight: '500' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  budget: { fontWeight: '700', fontSize: 14 },
  deadline: { fontSize: 12, fontWeight: '600' },
});
