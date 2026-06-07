import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, CalendarDays } from 'lucide-react';

const menu = [
  { to: '/admin', label: '대시보드', icon: LayoutDashboard, end: true },
  { to: '/admin/members', label: '회원관리', icon: Users },
  { to: '/admin/classes', label: '강의관리', icon: CalendarDays },
];

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-brand">
        Lany Dance
        <span>Admin</span>
      </div>
      <nav className="admin-sidebar-nav">
        {menu.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              isActive ? 'admin-sidebar-item is-active' : 'admin-sidebar-item'
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
