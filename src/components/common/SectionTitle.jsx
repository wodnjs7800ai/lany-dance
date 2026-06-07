// Section heading with optional action on the right.
export default function SectionTitle({ children, action, className = '' }) {
  return (
    <div className={`section-title ${className}`.trim()}>
      <h2>{children}</h2>
      {action && <div className="section-title-action">{action}</div>}
    </div>
  );
}
