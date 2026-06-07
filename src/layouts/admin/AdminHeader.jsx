import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminHeader() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="admin-header">
      <h1 className="admin-header-title">Lany Dance Admin</h1>
      <div className="admin-header-right">
        <span className="admin-header-name">관리자: {currentUser?.name}</span>
        <button type="button" className="admin-header-link" onClick={() => navigate('/')}>
          사용자 화면으로 이동
        </button>
        <button type="button" className="admin-header-link" onClick={handleLogout}>
          로그아웃
        </button>
      </div>
    </header>
  );
}
