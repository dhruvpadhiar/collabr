import { motion } from 'framer-motion';
import { useApi } from '../../hooks/useApi';
import Skeleton from '../../components/Skeleton';

const STATUS_COLORS = {
  pending: 'var(--color-warning)',
  accepted: 'var(--color-success)',
  declined: 'var(--color-error)',
};

export default function MyBids() {
  const { data: bids, loading, error } = useApi('/bids/mine', []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>My Bids</h1>
      <p className="text-secondary" style={{ fontSize: '0.9rem', marginBottom: 24 }}>Track the status of your submitted proposals.</p>

      {error && <div className="alert alert-error" style={{ marginBottom: 16 }}>{error}</div>}

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} style={{ background: 'var(--color-surface)', padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
              <Skeleton width="50%" style={{ marginBottom: 8 }} />
              <Skeleton width="30%" />
            </div>
          ))}
        </div>
      ) : bids?.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {bids.map((bid) => (
            <div key={bid.id} style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <p style={{ fontWeight: 600, marginBottom: 2 }}>{bid.campaignTitle}</p>
                  <p className="text-secondary" style={{ fontSize: '0.85rem' }}>{bid.brandName} · {bid.city}</p>
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '4px 10px', borderRadius: 20, background: `${STATUS_COLORS[bid.status]}22`, color: STATUS_COLORS[bid.status], textTransform: 'capitalize' }}>
                  {bid.status}
                </span>
              </div>
              <p className="text-secondary" style={{ fontSize: '0.85rem', marginBottom: 8 }}>{bid.message}</p>
              <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                {bid.amount === 0 ? 'Barter' : `₹${bid.amount.toLocaleString('en-IN')}`}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: 24, textAlign: 'center' }}>
          <p className="text-muted">You haven't submitted any bids yet. Head to the Campaign Feed to find opportunities!</p>
        </div>
      )}
    </motion.div>
  );
}
