import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { useApi } from '../../hooks/useApi';
import CampaignCard from '../../components/CampaignCard';
import Skeleton from '../../components/Skeleton';
import { spacing, radius } from '../../theme';

export default function MyCampaignsScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { data: campaigns, loading, error } = useApi('/campaigns/mine', []);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>My Campaigns</Text>
          <Text style={[styles.sub, { color: colors.textSecondary }]}>Manage your active campaigns.</Text>
        </View>
        <TouchableOpacity style={[styles.createBtn, { backgroundColor: colors.primary }]} onPress={() => router.push('/create-campaign')}>
          <Text style={styles.createText}>+ Create</Text>
        </TouchableOpacity>
      </View>

      {error && <Text style={[styles.error, { color: colors.error }]}>{error}</Text>}

      {loading ? (
        <View style={{ padding: spacing.lg, gap: spacing.md }}>
          {[1,2].map((i) => <Skeleton key={i} height={140} style={{ borderRadius: radius.md }} />)}
        </View>
      ) : (
        <FlatList
          data={campaigns}
          keyExtractor={(c) => c.id}
          contentContainerStyle={{ padding: spacing.lg }}
          renderItem={({ item }) => <CampaignCard campaign={item} />}
          ListEmptyComponent={
            <View style={{ alignItems: 'center', marginTop: 40 }}>
              <Text style={[styles.empty, { color: colors.textMuted }]}>No campaigns yet.</Text>
              <TouchableOpacity style={[styles.createBtn, { backgroundColor: colors.primary, marginTop: spacing.md }]} onPress={() => router.push('/create-campaign')}>
                <Text style={styles.createText}>Create your first campaign</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.lg, paddingBottom: spacing.sm, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '700' },
  sub: { fontSize: 14, marginTop: 2 },
  createBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  createText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  error: { margin: spacing.lg, fontSize: 14 },
  empty: { fontSize: 14 },
});
