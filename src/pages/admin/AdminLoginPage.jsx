import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLoginPage() {
  const { adminLogin } = useAuth();
  const navigate = useNavigate();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      adminLogin(loginId, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1 className="login-logo">Lany Dance Admin</h1>
        <p className="login-desc">관리자 로그인</p>

        <input
          className="form-input"
          type="text"
          placeholder="아이디 (admin)"
          value={loginId}
          onChange={(e) => setLoginId(e.target.value)}
        />
        <input
          className="form-input"
          type="password"
          placeholder="비밀번호 (1234)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="login-error">{error}</p>}

        <button type="submit" className="btn btn--primary btn--block">
          로그인
        </button>
        <Link to="/login" className="login-admin-link">
          일반 사용자 로그인으로 돌아가기
        </Link>
      </form>
    </div>
  );
}
