import { useState } from 'react';
import { motion } from 'framer-motion';
import CampaignCard from '../../components/CampaignCard';
import Skeleton from '../../components/Skeleton';
import BidModal from '../../components/BidModal';
import { useApi } from '../../hooks/useApi';

const NICHES = ['All', 'Food', 'Beauty', 'Travel', 'Fitness', 'Fashion', 'Tech', 'Gaming', 'Music', 'Lifestyle', 'Education'];

export default function CampaignFeed() {
  const [niche, setNiche] = useState('All');
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const url = niche === 'All' ? '/campaigns' : `/campaigns?niche=${niche}`;
  const { data: campaigns, loading, error } = useApi(url, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>Campaign Feed</h1>
          <p className="text-secondary" style={{ fontSize: '0.9rem' }}>Discover and bid on brand campaigns.</p>
        </div>
        <select
          value={niche}
          onChange={(e) => setNiche(e.target.value)}
          style={{ padding: '8px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', background: 'var(--input-bg)', color: 'var(--color-text)' }}
        >
          {NICHES.map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>

      {error && <div className="alert alert-error" style={{ marginBottom: 16 }}>{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} style={{ background: 'var(--color-surface)', padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
                  <Skeleton type="avatar" />
                  <div style={{ flex: 1, paddingTop: 6 }}>
                    <Skeleton width="60%" />
                    <Skeleton width="40%" />
                  </div>
                </div>
                <Skeleton height="60px" style={{ marginBottom: 16 }} />
                <Skeleton width="30%" />
              </div>
            ))
          : campaigns?.length > 0
            ? campaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} onClick={() => setSelectedCampaign(campaign)} />
              ))
            : !loading && (
                <div style={{ gridColumn: '1/-1', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: 40, textAlign: 'center' }}>
                  <p className="text-muted">No campaigns found for this niche.</p>
                </div>
              )
        }
      </div>

      <BidModal campaign={selectedCampaign} onClose={() => setSelectedCampaign(null)} />
    </motion.div>
  );
}
