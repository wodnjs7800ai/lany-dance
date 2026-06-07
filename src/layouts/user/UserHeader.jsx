import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Instagram, MessageCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { STUDIO_LINKS } from '../../utils/constants';

// Header: brand logo + social icons (+ desktop nav).
// On mobile, page navigation lives in the bottom nav.
export default function UserHeader() {
  const { isLoggedIn, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const linkClass = ({ isActive }) =>
    isActive ? 'user-nav-link is-active' : 'user-nav-link';

  return (
    <header className="user-header">
      <div className="user-header-inner">
        <Link to="/" className="brand-logo">
          Lany Dance
        </Link>

        <div className="user-header-right">
          <nav className="user-header-nav">
            <NavLink to="/" end className={linkClass}>
              홈
            </NavLink>
            <NavLink to="/register" className={linkClass}>
              수업 예약
            </NavLink>
            {isLoggedIn && (
              <NavLink to="/mypage" className={linkClass}>
                마이페이지
              </NavLink>
            )}
            {isAdmin && (
              <Link to="/admin" className="user-header-admin-link">
                관리자
              </Link>
            )}
            {isLoggedIn ? (
              <button type="button" className="user-nav-link user-nav-logout" onClick={handleLogout}>
                로그아웃
              </button>
            ) : (
              <Link to="/login" className="user-nav-cta">
                로그인
              </Link>
            )}
          </nav>

          <div className="user-header-social">
            <a
              href={STUDIO_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="header-icon header-icon--ig"
              aria-label="인스타그램"
            >
              <Instagram size={20} />
            </a>
            <a
              href={STUDIO_LINKS.kakaoChannel}
              target="_blank"
              rel="noreferrer"
              className="header-icon header-icon--kakao"
              aria-label="카카오 채널"
            >
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
