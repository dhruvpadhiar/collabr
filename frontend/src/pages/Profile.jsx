import { motion } from 'framer-motion';

export default function Profile() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>My Profile</h1>
        <p className="text-secondary" style={{ fontSize: '0.9rem' }}>Manage your account settings and profile details.</p>
      </div>

      <div className="form-card" style={{ maxWidth: 640 }}>
        <p className="text-muted">Profile settings placeholder. Will integrate with backend user profile API here.</p>
      </div>
    </motion.div>
  );
}
