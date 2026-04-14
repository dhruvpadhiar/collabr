import { motion } from 'framer-motion';
import StatCard from '../../components/StatCard';
import { Briefcase, Clock, FileCheck } from 'lucide-react';
import { useApi } from '../../hooks/useApi';

export default function BusinessDashboard() {
  const { data: user } = useApi('/me');
  const { data: stats } = useApi('/campaigns/stats', { activeCampaigns: 0, completedCampaigns: 0 });
  const { data: bids } = useApi('/bids/all', []);

  const pendingBids = bids?.length ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: 8 }}>
          Overview{user?.businessName ? ` — ${user.businessName}` : ''}
        </h1>
        <p className="text-secondary">Track your active campaigns and pending bids.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24, marginBottom: 40 }}>
        <StatCard title="Active Campaigns" value={String(stats?.activeCampaigns ?? 0)} type="primary" icon={<Briefcase />} />
        <StatCard title="Completed Campaigns" value={String(stats?.completedCampaigns ?? 0)} type="primary" icon={<FileCheck />} />
        <StatCard title="Pending Bids" value={String(pendingBids)} type="warning" icon={<Clock />} />
      </div>

      <div>
        <h2 style={{ fontSize: '1.2rem', marginBottom: 16 }}>Pending Actions</h2>
        <div style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: 24 }}>
          {pendingBids > 0
            ? <p className="text-secondary">You have <strong>{pendingBids}</strong> bid{pendingBids !== 1 ? 's' : ''} waiting for review. Go to Review Bids to accept or decline them.</p>
            : <p className="text-muted">No pending actions right now.</p>
          }
        </div>
      </div>
    </motion.div>
  );
}
