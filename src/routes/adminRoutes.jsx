import AdminLayout from '../layouts/admin/AdminLayout';
import AdminLoginPage from '../pages/admin/AdminLoginPage';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminMembersPage from '../pages/admin/AdminMembersPage';
import AdminClassesPage from '../pages/admin/AdminClassesPage';
import AdminRoute from './AdminRoute';

export const adminRoutes = [
  // Admin login lives outside the protected layout.
  { path: '/admin/login', element: <AdminLoginPage /> },
  {
    path: '/admin',
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      { index: true, element: <AdminDashboardPage /> },
      { path: 'members', element: <AdminMembersPage /> },
      { path: 'classes', element: <AdminClassesPage /> },
    ],
  },
];
