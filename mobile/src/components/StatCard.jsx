import { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { radius, spacing } from '../theme';

export default function StatCard({ title, value, type = 'primary', icon }) {
  const { colors } = useTheme();
  const [display, setDisplay] = useState(0);
  const numValue = parseInt(String(value).replace(/[^0-9]/g, '')) || 0;
  const prefix = String(value).replace(/[0-9.].*/, '') || '';
  const suffix = String(value).replace(/.*[0-9.]/, '') || '';

  useEffect(() => {
    let start = null;
    const duration = 600;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * numValue));
      if (progress < 1) requestAnimationFrame(step);
      else setDisplay(numValue);
    };
    requestAnimationFrame(step);
  }, [numValue]);

  const typeColor = type === 'success' ? colors.success : type === 'warning' ? colors.warning : colors.primary;

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.textSecondary }]}>{title}</Text>
        <View style={[styles.iconBox, { backgroundColor: typeColor + '22' }]}>
          {icon}
        </View>
      </View>
      <Text style={[styles.value, { color: typeColor }]}>
        {prefix}{display}{suffix}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.md, borderWidth: 1, padding: spacing.md, flex: 1, minWidth: 140 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  title: { fontSize: 13, fontWeight: '600' },
  iconBox: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  value: { fontSize: 26, fontWeight: '700' },
});
