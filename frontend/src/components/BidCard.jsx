import { motion } from 'framer-motion';
import StarRating from './StarRating';
import VerifiedBadge from './VerifiedBadge';
import './BidCard.css';

export default function BidCard({ bid, onAccept, onDecline }) {
  const isTopBid = bid.isRecommended;

  return (
    <motion.div 
      className={`bid-card hover-card ${isTopBid ? 'top-bid' : ''}`}
      layout
      exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
    >
      <div className="bid-influencer-info">
        <div className="influencer-avatar">
          {bid.influencerName.charAt(0)}
        </div>
        <div className="influencer-details">
          <h3 className="influencer-name">
            {bid.influencerName}
            {bid.isVerified && <VerifiedBadge />}
          </h3>
          <div className="influencer-stats">
            <span className="follower-count">{bid.followers} followers</span>
            <span className="dot">•</span>
            <StarRating rating={bid.rating} showNumber={true} />
          </div>
          <div className="niche-tags">
            {bid.nicheTags.map((tag, i) => (
              <span key={i} className="niche-tag">{tag}</span>
            ))}
          </div>
        </div>
        <div className="bid-amount-container">
          <div className="bid-amount">₹{bid.amount.toLocaleString()}</div>
          {isTopBid && <div className="recommended-badge">Recommended</div>}
        </div>
      </div>

      <div className="bid-message">
        <p>"{bid.message}"</p>
      </div>

      <div className="bid-actions">
        <button className="btn btn-outline btn-sm decline-btn" onClick={() => onDecline && onDecline(bid.id)}>
          Decline
        </button>
        <button className="btn btn-primary btn-sm" onClick={() => onAccept && onAccept(bid.id)}>
          Accept Bid
        </button>
      </div>
    </motion.div>
  );
}
