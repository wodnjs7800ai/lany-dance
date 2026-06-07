import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { AuthProvider } from '../context/AuthContext';
import { AppDataProvider } from '../context/AppDataContext';
import { ToastProvider } from '../context/ToastContext';

export default function App() {
  return (
    <AuthProvider>
      <AppDataProvider>
        <ToastProvider>
          <RouterProvider router={router} />
        </ToastProvider>
      </AppDataProvider>
    </AuthProvider>
  );
}
