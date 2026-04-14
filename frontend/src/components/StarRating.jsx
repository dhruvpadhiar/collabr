import { Star } from 'lucide-react';
import { useState } from 'react';
import './StarRating.css';

export default function StarRating({ rating = 0, onChange, interactive = false, showNumber = false }) {
  const [hoverRating, setHoverRating] = useState(0);

  const displayRating = interactive && hoverRating > 0 ? hoverRating : parseFloat(rating) || 0;

  return (
    <div className={`star-rating ${interactive ? 'interactive' : ''}`}>
      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => {
          // If displayRating is 4.5, star 5 is half-filled
          let fillPerc = 0;
          if (displayRating >= star) fillPerc = 100;
          else if (displayRating >= star - 0.5) fillPerc = 50;

          return (
            <button
              key={star}
              type="button"
              className="star-btn"
              disabled={!interactive}
              onClick={() => interactive && onChange && onChange(star)}
              onMouseEnter={() => interactive && setHoverRating(star)}
              onMouseLeave={() => interactive && setHoverRating(0)}
              style={{ '--fill': `${fillPerc}%` }}
            >
              <Star className="star-icon stroke" size={16} />
              <Star className="star-icon fill" size={16} />
            </button>
          );
        })}
      </div>
      {showNumber && <span className="rating-number">{displayRating > 0 ? displayRating.toFixed(1) : 'New'}</span>}
    </div>
  );
}
