import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { PROVIDER } from '../../utils/constants';

export default function LoginPage() {
  const { loginWithSocial } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (provider) => {
    loginWithSocial(provider);
    const redirectTo = location.state?.from?.pathname || '/mypage';
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="login-page login-page--embedded">
      <div className="login-card">
        <h1 className="login-logo">Lany Dance</h1>
        <p className="login-desc">
          라니댄스 수강신청은 소셜 로그인 후 이용할 수 있어요.
        </p>

        <button
          type="button"
          className="social-btn social-btn--kakao"
          onClick={() => handleLogin(PROVIDER.KAKAO)}
        >
          카카오로 시작하기
        </button>
        <button
          type="button"
          className="social-btn social-btn--naver"
          onClick={() => handleLogin(PROVIDER.NAVER)}
        >
          네이버로 시작하기
        </button>

        <p className="login-terms">
          로그인 시 이용약관 및 개인정보 처리방침에 동의한 것으로 간주됩니다.
        </p>
        <Link to="/admin/login" className="login-admin-link">
          관리자이신가요? 관리자 로그인
        </Link>
      </div>
    </div>
  );
}
