import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { radius } from '../theme';

export default function Button({ title, onPress, loading, variant = 'primary', style, disabled }) {
  const { colors } = useTheme();
  const isOutline = variant === 'outline';

  return (
    <TouchableOpacity
      style={[
        styles.btn,
        isOutline
          ? { borderWidth: 1.5, borderColor: colors.border, backgroundColor: 'transparent' }
          : { backgroundColor: disabled || loading ? colors.primary + '99' : colors.primary },
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading
        ? <ActivityIndicator color={isOutline ? colors.text : '#fff'} size="small" />
        : <Text style={[styles.text, { color: isOutline ? colors.text : '#fff' }]}>{title}</Text>
      }
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { borderRadius: radius.sm, paddingVertical: 14, alignItems: 'center', justifyContent: 'center' },
  text: { fontWeight: '700', fontSize: 15 },
});
