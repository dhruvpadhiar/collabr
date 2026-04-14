import { motion } from 'framer-motion';
import StatCard from '../../components/StatCard';
import { DollarSign, FileCheck, Activity } from 'lucide-react';
import { useApi } from '../../hooks/useApi';

export default function InfluencerDashboard() {
  const { data: user } = useApi('/me');
  const { data: stats } = useApi('/bids/stats', { activeBids: 0, completedCollabs: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="dashboard-page"
    >
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: 8 }}>
          Welcome back{user?.fullName ? `, ${user.fullName.split(' ')[0]}` : ''}!
        </h1>
        <p className="text-secondary">Here's your performance overview.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24, marginBottom: 40 }}>
        <StatCard title="Active Bids" value={String(stats?.activeBids ?? 0)} type="primary" icon={<Activity />} />
        <StatCard title="Completed Collabs" value={String(stats?.completedCollabs ?? 0)} type="primary" icon={<FileCheck />} />
        <StatCard title="Base Rate" value={user?.baseRate != null ? `₹${user.baseRate.toLocaleString('en-IN')}` : '—'} type="success" icon={<DollarSign />} />
      </div>

      <div>
        <h2 style={{ fontSize: '1.2rem', marginBottom: 16 }}>Recent Activity</h2>
        <div style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: 24 }}>
          <p className="text-muted">No recent activity to show yet. Start bidding on campaigns!</p>
        </div>
      </div>
    </motion.div>
  );
}
