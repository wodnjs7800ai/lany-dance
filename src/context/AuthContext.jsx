import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { mockSocialLogin } from '../services/auth/socialAuth.mock';
import { mockAdmins } from '../data/mockAdmins';
import { ROLE } from '../utils/constants';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [role, setRole] = useState(null); // 'user' | 'admin'

  // Social login (kakao | naver) — mock implementation.
  const loginWithSocial = useCallback((provider) => {
    const { user } = mockSocialLogin(provider);
    setCurrentUser(user);
    setRole(ROLE.USER);
    return user;
  }, []);

  // Admin login with id/password — separate from social login.
  const adminLogin = useCallback((loginId, password) => {
    const admin = mockAdmins.find(
      (item) => item.loginId === loginId && item.password === password
    );
    if (!admin) {
      throw new Error('관리자 정보가 일치하지 않습니다.');
    }
    setCurrentUser(admin);
    setRole(ROLE.ADMIN);
    return admin;
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setRole(null);
  }, []);

  const value = useMemo(
    () => ({
      currentUser,
      role,
      isLoggedIn: Boolean(currentUser),
      isAdmin: role === ROLE.ADMIN,
      loginWithSocial,
      adminLogin,
      logout,
    }),
    [currentUser, role, loginWithSocial, adminLogin, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
