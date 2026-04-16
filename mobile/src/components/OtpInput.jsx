import { useRef } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { radius, spacing } from '../theme';

export default function OtpInput({ value, onChange, onComplete }) {
  const { colors } = useTheme();
  const inputs = useRef([]);
  const digits = Array.from({ length: 6 }, (_, i) => value[i] || '');

  const handleChange = (text, index) => {
    const cleaned = text.replace(/[^0-9]/g, '').slice(-1);
    const arr = [...digits];
    arr[index] = cleaned;
    const next = arr.join('');
    onChange(next);
    if (cleaned && index < 5) inputs.current[index + 1]?.focus();
    if (next.length === 6) onComplete?.(next);
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.row}>
      {digits.map((d, i) => (
        <TextInput
          key={i}
          ref={(r) => (inputs.current[i] = r)}
          style={[styles.box, { backgroundColor: colors.inputBg, borderColor: d ? colors.primary : colors.inputBorder, color: colors.text }]}
          value={d}
          onChangeText={(t) => handleChange(t, i)}
          onKeyPress={(e) => handleKeyPress(e, i)}
          keyboardType="number-pad"
          maxLength={1}
          selectTextOnFocus
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.sm, justifyContent: 'center', marginBottom: spacing.lg },
  box: { width: 46, height: 54, borderWidth: 1.5, borderRadius: radius.sm, textAlign: 'center', fontSize: 22, fontWeight: '700' },
});
