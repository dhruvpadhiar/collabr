import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload } from 'lucide-react';
import api from '../../api';
import { useApi } from '../../hooks/useApi';
import { useToast } from '../../context/ToastProvider';

export default function SubmitContent() {
  const { addToast } = useToast();
  const { data: bids, loading: bidsLoading } = useApi('/bids/mine', []);
  const acceptedBids = bids?.filter((b) => b.status === 'accepted') || [];

  const [campaignId, setCampaignId] = useState('');
  const [contentLink, setContentLink] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!campaignId) return addToast('error', 'Please select a campaign');
    if (!contentLink.trim()) return addToast('error', 'Please provide a content link');

    setLoading(true);
    try {
      await api.post('/submissions', { campaignId, contentLink });
      addToast('success', 'Content submitted successfully!');
      setContentLink('');
      setCampaignId('');
    } catch (err) {
      addToast('error', err.response?.data?.message || 'Submission failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>Submit Content</h1>
      <p className="text-secondary" style={{ fontSize: '0.9rem', marginBottom: 24 }}>Submit your final deliverables for an accepted campaign.</p>

      <div className="form-card" style={{ maxWidth: 600, padding: 32 }}>
        {bidsLoading ? (
          <p className="text-muted">Loading your accepted campaigns…</p>
        ) : acceptedBids.length === 0 ? (
          <p className="text-muted">You don't have any accepted bids yet. Once a business accepts your bid, you can submit content here.</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Campaign</label>
              <select value={campaignId} onChange={(e) => setCampaignId(e.target.value)} required>
                <option value="">Select a campaign…</option>
                {acceptedBids.map((b) => (
                  <option key={b.id} value={b.campaignId}>{b.campaignTitle} — {b.brandName}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Link to published post / reel</label>
              <input
                value={contentLink}
                onChange={(e) => setContentLink(e.target.value)}
                placeholder="https://instagram.com/p/…"
                required
              />
            </div>

            <div style={{ margin: '24px 0', border: '2px dashed var(--color-border)', borderRadius: 'var(--radius-md)', padding: 40, textAlign: 'center', color: 'var(--color-text-muted)' }}>
              <Upload size={32} style={{ marginBottom: 12 }} />
              <p style={{ fontSize: '0.9rem' }}>File upload coming soon</p>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <span className="spinner" /> : 'Submit Deliverables'}
            </button>
          </form>
        )}
      </div>
    </motion.div>
  );
}
