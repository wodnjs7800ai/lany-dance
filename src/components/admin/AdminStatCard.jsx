// Summary stat card for the admin dashboard.
export default function AdminStatCard({ label, value, icon: Icon }) {
  return (
    <div className="admin-stat-card card">
      {Icon && (
        <div className="admin-stat-icon">
          <Icon size={20} />
        </div>
      )}
      <div className="admin-stat-info">
        <span className="admin-stat-label">{label}</span>
        <strong className="admin-stat-value">{value}</strong>
      </div>
    </div>
  );
}
