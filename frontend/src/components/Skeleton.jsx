export default function Skeleton({ type = 'text', width, height, style = {} }) {
  const baseStyle = {
    ...style,
    width: width || (type === 'text' ? '100%' : type === 'avatar' ? '48px' : 'auto'),
    height: height || (type === 'text' ? '1em' : type === 'avatar' ? '48px' : '200px'),
    borderRadius: type === 'avatar' ? '50%' : 'var(--radius-sm)',
    marginBottom: type === 'text' ? '8px' : '0'
  };

  return <div className="skeleton-shimmer" style={baseStyle} />;
}
