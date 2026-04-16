import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { radius, spacing } from '../theme';

export default function Input({ label, error, style, ...props }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.group, style]}>
      {label && <Text style={[styles.label, { color: colors.text }]}>{label}</Text>}
      <TextInput
        style={[
          styles.input,
          { backgroundColor: colors.inputBg, borderColor: error ? colors.error : colors.inputBorder, color: colors.text },
        ]}
        placeholderTextColor={colors.textMuted}
        {...props}
      />
      {error && <Text style={[styles.error, { color: colors.error }]}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { marginBottom: spacing.md },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 6 },
  input: { borderWidth: 1.5, borderRadius: radius.sm, padding: 12, fontSize: 15 },
  error: { fontSize: 12, marginTop: 4 },
});
