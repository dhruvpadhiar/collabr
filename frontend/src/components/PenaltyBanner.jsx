import { AlertTriangle } from 'lucide-react';

export default function PenaltyBanner({ title, message, onResolve }) {
  return (
    <div className="penalty-banner">
      <AlertTriangle size={24} color="var(--color-error)" style={{ flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <h4 style={{ margin: '0 0 4px', fontSize: '1rem', fontWeight: 700 }}>{title}</h4>
        <p style={{ margin: '0 0 12px', fontSize: '0.9rem', opacity: 0.9 }}>{message}</p>
        <button 
          onClick={onResolve}
          style={{
            background: 'var(--color-error)',
            color: '#fff',
            border: 'none',
            padding: '6px 14px',
            borderRadius: '4px',
            fontSize: '0.85rem',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Resolve Now
        </button>
      </div>
    </div>
  );
}
