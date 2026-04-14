import { Lock, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function PaymentStatus({ status, amount }) {
  const config = {
    escrow: {
      icon: <Lock size={16} />,
      color: 'var(--color-text)', // Neutral for escrow lock
      text: 'In Escrow'
    },
    released: {
      icon: <CheckCircle2 size={16} />,
      color: 'var(--color-success)',
      text: 'Released'
    },
    penalty: {
      icon: <AlertTriangle size={16} />,
      color: 'var(--color-error)',
      text: 'Flagged'
    }
  };

  const current = config[status] || config.escrow;
  const displayAmount = amount ? `₹${amount.toLocaleString()}` : '';

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: current.color, fontSize: '0.85rem', fontWeight: 600 }}>
      {current.icon}
      <span>{displayAmount ? `${displayAmount} • ${current.text}` : current.text}</span>
    </div>
  );
}
