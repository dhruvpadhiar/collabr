import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BidCard from '../../components/BidCard';
import Skeleton from '../../components/Skeleton';
import { useApi } from '../../hooks/useApi';
import { useToast } from '../../context/ToastProvider';
import api from '../../api';

export default function ReviewBids() {
  const { data: bids, loading, error, refetch } = useApi('/bids/all', []);
  const { addToast } = useToast();
  const [processing, setProcessing] = useState(null);

  const handleAction = async (id, status) => {
    setProcessing(id);
    try {
      await api.patch(`/bids/${id}`, { status });
      addToast('success', status === 'accepted' ? 'Bid accepted!' : 'Bid declined');
      refetch();
    } catch (err) {
      addToast('error', err.response?.data?.message || 'Action failed');
    } finally {
      setProcessing(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>Review Bids</h1>
        <p className="text-secondary" style={{ fontSize: '0.9rem' }}>Review proposals from influencers for your active campaigns.</p>
      </div>

      {error && <div className="alert alert-error" style={{ marginBottom: 16 }}>{error}</div>}

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} style={{ background: 'var(--color-surface)', padding: 24, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
              <Skeleton width="40%" style={{ marginBottom: 12 }} />
              <Skeleton height="50px" style={{ marginBottom: 12 }} />
              <Skeleton width="25%" />
            </div>
          ))}
        </div>
      ) : bids?.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 700px)', gap: 20 }}>
          <AnimatePresence>
            {bids.map((bid) => (
              <BidCard
                key={bid.id}
                bid={bid}
                onAccept={(id) => handleAction(id, 'accepted')}
                onDecline={(id) => handleAction(id, 'declined')}
                disabled={processing === bid.id}
              />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: 40, textAlign: 'center' }}>
          <p className="text-muted">No pending bids to review at this time.</p>
        </div>
      )}
    </motion.div>
  );
}
