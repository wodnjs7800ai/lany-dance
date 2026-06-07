import { createBrowserRouter } from 'react-router-dom';
import { userRoutes } from '../routes/userRoutes';
import { adminRoutes } from '../routes/adminRoutes';

export const router = createBrowserRouter([...userRoutes, ...adminRoutes]);
