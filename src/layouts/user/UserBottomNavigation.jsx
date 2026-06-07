import { NavLink } from 'react-router-dom';
import { Home, Music, User } from 'lucide-react';

const navItems = [
  { to: '/', label: '홈', icon: Home, end: true },
  { to: '/register', label: '수업 예약', icon: Music },
  { to: '/mypage', label: '마이', icon: User },
];

export default function UserBottomNavigation() {
  return (
    <nav className="user-bottom-nav">
      {navItems.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            isActive ? 'user-bottom-nav-item is-active' : 'user-bottom-nav-item'
          }
        >
          <Icon size={20} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
