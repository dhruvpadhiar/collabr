import StarRating from './StarRating';
import VerifiedBadge from './VerifiedBadge';
import './CampaignCard.css';

export default function CampaignCard({ campaign, onClick }) {
  // Budget range calculation
  const getBudgetDisplay = () => {
    if (campaign.isBarterOnly) return 'Barter Only';
    return `₹${campaign.budgetMin.toLocaleString()} - ₹${campaign.budgetMax.toLocaleString()}`;
  };

  // Deadline styling
  const getDeadlineStyle = () => {
    const isUrgent = campaign.daysLeft <= 3;
    return isUrgent ? 'text-warning font-bold' : 'text-muted';
  };

  return (
    <div className="campaign-card hover-card" onClick={() => onClick && onClick(campaign)}>
      <div className="campaign-card-header">
        <div className="brand-info">
          <div className="brand-avatar">
            {campaign.brandName.charAt(0)}
          </div>
          <div>
            <h3 className="brand-name">
              {campaign.brandName}
              {campaign.isVerified && <VerifiedBadge />}
            </h3>
            <div className="brand-meta">
              <StarRating rating={campaign.brandRating} showNumber={true} />
              <span className="dot">•</span>
              <span>{campaign.city}</span>
            </div>
          </div>
        </div>
        {campaign.isBarterOnly && (
          <span className="barter-badge">Barter</span>
        )}
      </div>

      <div className="campaign-body">
        <h4 className="campaign-title">{campaign.title}</h4>
        <p className="campaign-desc">{campaign.description}</p>
        
        <div className="campaign-tags">
          {campaign.tags.map((tag, i) => (
            <span key={i} className="campaign-tag">{tag}</span>
          ))}
        </div>
      </div>

      <div className="campaign-footer">
        <div className="campaign-budget text-success font-bold">
          {getBudgetDisplay()}
        </div>
        <div className={`campaign-deadline ${getDeadlineStyle()}`}>
          Ends in {campaign.daysLeft}d
        </div>
      </div>
    </div>
  );
}
