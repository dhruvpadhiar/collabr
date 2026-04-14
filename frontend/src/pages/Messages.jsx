import { motion } from 'framer-motion';

export default function Messages() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>Messages</h1>
        <p className="text-secondary" style={{ fontSize: '0.9rem' }}>Chat with your collab partners.</p>
      </div>

      <div style={{ display: 'flex', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', height: '60vh', minHeight: 400 }}>
        <div style={{ width: 280, borderRight: '1px solid var(--color-border)', padding: 16 }}>
          <p className="text-muted" style={{ fontSize: '0.85rem' }}>No conversations yet.</p>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p className="text-muted">Select a conversation to start chatting</p>
        </div>
      </div>
    </motion.div>
  );
}
