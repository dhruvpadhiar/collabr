import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import api from '../../api';
import { useToast } from '../../context/ToastProvider';

const NICHE_TAGS = ['Food', 'Travel', 'Beauty', 'Fashion', 'Fitness', 'Tech', 'Gaming', 'Music', 'Lifestyle', 'Education'];

export default function CreateCampaign() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);

  const [form, setForm] = useState({
    title: '',
    description: '',
    isBarterOnly: false,
    budgetMin: '',
    budgetMax: '',
    daysLeft: '',
  });

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.isBarterOnly && Number(form.budgetMin) > Number(form.budgetMax)) {
      return addToast('error', 'Min budget cannot exceed max budget');
    }

    setLoading(true);
    try {
      await api.post('/campaigns', { ...form, tags: selectedTags });
      addToast('success', 'Campaign published!');
      navigate('/dashboard/my-campaigns');
    } catch (err) {
      addToast('error', err.response?.data?.message || 'Failed to create campaign');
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
      <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>Create Campaign</h1>
      <p className="text-secondary" style={{ fontSize: '0.9rem', marginBottom: 24 }}>Post a new opportunity to attract influencers.</p>

      <div className="form-card" style={{ maxWidth: 640 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Campaign Title</label>
            <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Summer Menu Launch" required />
          </div>

          <div className="form-group">
            <label>Description & Requirements</label>
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Detail what you need from the influencer… (min 50 chars)" required minLength={50} />
          </div>

          <div className="form-group">
            <label>Niche Tags</label>
            <div className="tag-grid">
              {NICHE_TAGS.map((tag) => (
                <span
                  key={tag}
                  className={`tag-chip ${selectedTags.includes(tag) ? 'active' : ''}`}
                  onClick={() => toggleTag(tag)}
                  style={{ cursor: 'pointer', transition: 'background-color 0.2s' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontWeight: 500 }}>
              <input type="checkbox" name="isBarterOnly" checked={form.isBarterOnly} onChange={handleChange} />
              This is a Barter-only campaign (no cash exchange)
            </label>
          </div>

          {!form.isBarterOnly && (
            <div className="form-row">
              <div className="form-group">
                <label>Min Budget (₹)</label>
                <input name="budgetMin" type="number" min="0" value={form.budgetMin} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Max Budget (₹)</label>
                <input name="budgetMax" type="number" min="0" value={form.budgetMax} onChange={handleChange} required />
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Campaign Duration (Days from now)</label>
            <input name="daysLeft" type="number" min="1" value={form.daysLeft} onChange={handleChange} placeholder="e.g. 7" required />
          </div>

          <div style={{ marginTop: 32 }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <span className="spinner" /> : 'Publish Campaign'}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
