import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import api from '../api';
import { useToast } from '../context/ToastProvider';

export default function BidModal({ campaign, onClose }) {
  const { addToast } = useToast();
  const [amount, setAmount] = useState(campaign?.budgetMin || '');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return addToast('error', 'Please add a message to your bid');

    setLoading(true);
    try {
      await api.post('/bids', { campaignId: campaign.id, amount: Number(amount), message });
      addToast('success', 'Bid submitted successfully!');
      onClose();
    } catch (err) {
      addToast('error', err.response?.data?.message || 'Failed to submit bid');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {campaign && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: 32, width: '100%', maxWidth: 480 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <h2 style={{ fontSize: '1.2rem', marginBottom: 4 }}>Place a Bid</h2>
                <p className="text-secondary" style={{ fontSize: '0.85rem' }}>{campaign.title} · {campaign.brandName}</p>
              </div>
              <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: 4 }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {!campaign.isBarterOnly && (
                <div className="form-group">
                  <label>Your Bid Amount (₹)</label>
                  <input
                    type="number"
                    min={campaign.budgetMin || 0}
                    max={campaign.budgetMax || undefined}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder={`Budget: ₹${campaign.budgetMin?.toLocaleString()} – ₹${campaign.budgetMax?.toLocaleString()}`}
                    required
                  />
                </div>
              )}

              <div className="form-group">
                <label>Your Pitch</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell the brand why you're the right fit…"
                  required
                  rows={4}
                />
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? <span className="spinner" /> : 'Submit Bid'}
                </button>
                <button type="button" className="btn" onClick={onClose} style={{ background: 'transparent', border: '1px solid var(--color-border)' }}>
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
