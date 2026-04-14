import { ShieldCheck } from 'lucide-react';

export default function VerifiedBadge({ size = 16, withText = false }) {
  return (
    <span style={{ 
      display: 'inline-flex', 
      alignItems: 'center', 
      gap: 4, 
      color: 'var(--color-success)',
      backgroundColor: withText ? 'var(--color-success-bg)' : 'transparent',
      padding: withText ? '4px 8px' : '0',
      borderRadius: '20px',
      fontSize: '0.8rem',
      fontWeight: 600,
      border: withText ? '1px solid var(--color-success-border)' : 'none'
    }} title="Verified User">
      <ShieldCheck size={size} fill="currentColor" color="var(--color-bg)" />
      {withText && 'Verified'}
    </span>
  );
}
