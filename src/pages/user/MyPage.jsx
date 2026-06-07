import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Heart,
  CalendarCheck,
  Coins,
  Bell,
  MessageCircle,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import Avatar from '../../components/common/Avatar';
import Modal from '../../components/common/Modal';
import NoticeSection from '../../components/user/NoticeSection';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { mockStudio } from '../../data/mockStudio';
import { homeNotices } from '../../data/mockNotices';
import { formatPoint } from '../../utils/formatPoint';
import { REGISTRATION_STATUS } from '../../utils/constants';

export default function MyPage() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { registrations, getUserById } = useAppData();
  const [noticeOpen, setNoticeOpen] = useState(false);

  const liveUser = getUserById(currentUser.id) || currentUser;

  const upcomingCount = useMemo(
    () =>
      registrations.filter(
        (r) => r.userId === currentUser.id && r.status === REGISTRATION_STATUS.REGISTERED
      ).length,
    [registrations, currentUser.id]
  );

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menu = [
    {
      label: '내가 신청한 수업',
      icon: CalendarCheck,
      badge: upcomingCount > 0 ? `${upcomingCount}개 예정` : null,
      onClick: () => navigate('/mypage/classes'),
    },
    {
      label: '포인트 내역',
      icon: Coins,
      badge: formatPoint(liveUser.pointBalance),
      onClick: () => navigate('/mypage/points'),
    },
    {
      label: '공지사항',
      icon: Bell,
      badge: homeNotices.length > 0 ? `${homeNotices.length}건` : null,
      onClick: () => setNoticeOpen(true),
    },
    {
      label: '1:1 문의',
      icon: MessageCircle,
      onClick: () => window.open(mockStudio.links.instagram, '_blank', 'noreferrer'),
    },
    { label: '로그아웃', icon: LogOut, onClick: handleLogout, danger: true },
  ];

  return (
    <div className="page-container mypage">
      <section className="mypage-profile">
        <Avatar name={liveUser.name} src="/img/profile_img.png" size={56} />
        <div className="mypage-profile-text">
          <p className="mypage-profile-hello">
            안녕하세요, <span>{liveUser.name}</span> 회원님!
          </p>
          <p className="mypage-profile-sub">오늘도 즐겁게 춤춰볼까요?</p>
        </div>
        <Heart className="mypage-profile-heart" size={40} />
      </section>

      <button
        type="button"
        className="mypage-point-summary"
        onClick={() => navigate('/mypage/points')}
      >
        <span className="mypage-point-summary-label">보유 포인트</span>
        <span className="mypage-point-summary-value">
          {formatPoint(liveUser.pointBalance)}
          <ChevronRight size={18} />
        </span>
      </button>

      <ul className="menu-list">
        {menu.map(({ label, icon: Icon, badge, onClick, danger }) => (
          <li key={label}>
            <button
              type="button"
              className={`menu-item ${danger ? 'is-danger' : ''}`.trim()}
              onClick={onClick}
            >
              <span className="menu-item-left">
                <Icon size={19} />
                {label}
              </span>
              <span className="menu-item-right">
                {badge && <span className="menu-item-badge">{badge}</span>}
                <ChevronRight size={18} className="menu-item-chevron" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Modal open={noticeOpen} onClose={() => setNoticeOpen(false)} title="공지사항">
        <NoticeSection />
      </Modal>
    </div>
  );
}
