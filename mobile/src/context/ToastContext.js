import { createContext, useContext, useState, useCallback, useRef } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const counter = useRef(0);

  const addToast = useCallback((type, message) => {
    const id = ++counter.current;
    setToasts((p) => [...p, { id, type, message }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);

  const remove = useCallback((id) => setToasts((p) => p.filter((t) => t.id !== id)), []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <ToastOverlay toasts={toasts} onRemove={remove} />
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);

// Inline overlay to avoid circular imports
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

function ToastOverlay({ toasts, onRemove }) {
  if (!toasts.length) return null;
  return (
    <View style={styles.container} pointerEvents="box-none">
      {toasts.map((t) => (
        <TouchableOpacity key={t.id} onPress={() => onRemove(t.id)} activeOpacity={0.9}>
          <View style={[styles.toast, t.type === 'error' ? styles.error : t.type === 'success' ? styles.success : styles.info]}>
            <Text style={styles.text}>{t.message}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', bottom: 90, left: 16, right: 16, zIndex: 9999, gap: 8 },
  toast: { padding: 14, borderRadius: 10, marginBottom: 8 },
  success: { backgroundColor: '#16a34a' },
  error: { backgroundColor: '#dc2626' },
  info: { backgroundColor: '#6c63ff' },
  text: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
