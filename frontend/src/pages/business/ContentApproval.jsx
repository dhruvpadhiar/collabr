import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useApi } from '../../hooks/useApi';
import { useToast } from '../../context/ToastProvider';
import Skeleton from '../../components/Skeleton';
import api from '../../api';

export default function ContentApproval() {
  const { data: submissions, loading, error, refetch } = useApi('/submissions/pending', []);
  const { addToast } = useToast();
  const [processing, setProcessing] = useState(null);

  const handleAction = async (id, status) => {
    setProcessing(id);
    try {
      await api.patch(`/submissions/${id}`, { status });
      addToast('success', status === 'approved' ? 'Content approved!' : 'Content rejected');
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
      <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>Content Approval</h1>
      <p className="text-secondary" style={{ fontSize: '0.9rem', marginBottom: 24 }}>Review deliverables submitted by influencers.</p>

      {error && <div className="alert alert-error" style={{ marginBottom: 16 }}>{error}</div>}

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} style={{ background: 'var(--color-surface)', padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
              <Skeleton width="50%" style={{ marginBottom: 8 }} />
              <Skeleton width="35%" />
            </div>
          ))}
        </div>
      ) : submissions?.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {submissions.map((s) => (
            <div key={s.id} style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: 20 }}>
              <div style={{ marginBottom: 12 }}>
                <p style={{ fontWeight: 600, marginBottom: 2 }}>{s.campaignTitle}</p>
                <p className="text-secondary" style={{ fontSize: '0.85rem' }}>by {s.influencerName}</p>
              </div>

              {s.contentLink && (
                <a
                  href={s.contentLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', color: 'var(--color-primary)', marginBottom: 16 }}
                >
                  <ExternalLink size={14} /> View submitted content
                </a>
              )}

              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  className="btn btn-primary"
                  style={{ width: 'auto', padding: '8px 20px', fontSize: '0.85rem' }}
                  onClick={() => handleAction(s.id, 'approved')}
                  disabled={processing === s.id}
                >
                  Approve
                </button>
                <button
                  className="btn"
                  style={{ width: 'auto', padding: '8px 20px', fontSize: '0.85rem', background: 'var(--color-surface-2)', border: '1px solid var(--color-border)' }}
                  onClick={() => handleAction(s.id, 'rejected')}
                  disabled={processing === s.id}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: 24, textAlign: 'center' }}>
          <p className="text-muted">No deliverables pending approval.</p>
        </div>
      )}
    </motion.div>
  );
}
