import { motion, useAnimation, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import './StatCard.css';

export default function StatCard({ title, value, type = 'primary', icon }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const numValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
  const prefix = value.replace(/[0-9.].*/, '') || '';
  const suffix = value.replace(/.*[0-9.]/, '') || '';

  useEffect(() => {
    if (isInView) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / 600, 1);
        // Easing out curve
        const easeOut = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.floor(easeOut * numValue));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setDisplayValue(numValue);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, numValue]);

  return (
    <div className="stat-card hover-card" ref={ref}>
      <div className="stat-header">
        <h3 className="stat-title">{title}</h3>
        <div className={`stat-icon icon-${type}`}>{icon}</div>
      </div>
      <div className={`stat-value text-${type}`}>
        {prefix}{displayValue}{suffix}
      </div>
    </div>
  );
}
