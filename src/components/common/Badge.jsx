// Status badge. `tone` maps to a color class (e.g. open, almostFull, closed).
export default function Badge({ tone = 'open', children, className = '' }) {
  return <span className={`badge badge--${tone} ${className}`.trim()}>{children}</span>;
}
