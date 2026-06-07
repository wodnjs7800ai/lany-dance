import { Outlet } from 'react-router-dom';
import UserLayout from '../layouts/user/UserLayout';
import MainPage from '../pages/user/MainPage';
import ClassRegistrationPage from '../pages/user/ClassRegistrationPage';
import ClassDetailPage from '../pages/user/ClassDetailPage';
import MyPage from '../pages/user/MyPage';
import MyClassesPage from '../pages/user/MyClassesPage';
import MyPointsPage from '../pages/user/MyPointsPage';
import ReservationConfirmPage from '../pages/user/ReservationConfirmPage';
import LoginPage from '../pages/user/LoginPage';
import ProtectedRoute from './ProtectedRoute';

export const userRoutes = [
  {
    path: '/',
    element: <UserLayout />,
    children: [
      { index: true, element: <MainPage /> },
      { path: 'register', element: <ClassRegistrationPage /> },
      // Login keeps the header + bottom nav so users can navigate back.
      { path: 'login', element: <LoginPage /> },
      { path: 'classes/:classId', element: <ClassDetailPage /> },
      {
        path: 'apply/:classId',
        element: (
          <ProtectedRoute>
            <ReservationConfirmPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'mypage',
        element: (
          <ProtectedRoute>
            <Outlet />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <MyPage /> },
          { path: 'classes', element: <MyClassesPage /> },
          { path: 'points', element: <MyPointsPage /> },
        ],
      },
    ],
  },
];
