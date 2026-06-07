import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Requires an admin. Redirects to the admin login otherwise.
export default function AdminRoute({ children }) {
  const { isLoggedIn, isAdmin } = useAuth();

  if (!isLoggedIn || !isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}
