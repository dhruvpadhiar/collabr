import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import CampaignCard from '../../components/CampaignCard';
import Skeleton from '../../components/Skeleton';
import { useApi } from '../../hooks/useApi';

export default function MyCampaigns() {
  const { data: campaigns, loading, error } = useApi('/campaigns/mine', []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>My Campaigns</h1>
          <p className="text-secondary" style={{ fontSize: '0.9rem' }}>Manage your active and past campaigns.</p>
        </div>
        <Link to="/dashboard/create-campaign" className="btn btn-primary" style={{ width: 'auto' }}>
          Create Campaign
        </Link>
      </div>

      {error && <div className="alert alert-error" style={{ marginBottom: 16 }}>{error}</div>}

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} style={{ background: 'var(--color-surface)', padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
              <Skeleton width="60%" style={{ marginBottom: 12 }} />
              <Skeleton height="60px" style={{ marginBottom: 12 }} />
              <Skeleton width="40%" />
            </div>
          ))}
        </div>
      ) : campaigns?.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
          {campaigns.map((c) => <CampaignCard key={c.id} campaign={c} />)}
        </div>
      ) : (
        <div style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: 40, textAlign: 'center' }}>
          <p className="text-muted" style={{ marginBottom: 16 }}>You don't have any active campaigns.</p>
          <Link to="/dashboard/create-campaign" className="btn btn-primary" style={{ width: 'auto' }}>Create your first campaign</Link>
        </div>
      )}
    </motion.div>
  );
}
