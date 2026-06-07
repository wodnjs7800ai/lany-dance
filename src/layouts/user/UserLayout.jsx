import { Outlet } from 'react-router-dom';
import NoticeBanner from './NoticeBanner';
import UserHeader from './UserHeader';
import UserBottomNavigation from './UserBottomNavigation';
import Footer from './Footer';

export default function UserLayout() {
  return (
    <div className="user-app-shell">
      <NoticeBanner />
      <UserHeader />
      <main className="user-main">
        <Outlet />
      </main>
      <Footer />
      <UserBottomNavigation />
    </div>
  );
}
