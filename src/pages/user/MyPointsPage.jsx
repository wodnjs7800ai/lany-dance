import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Info } from 'lucide-react';
import PointBalanceCard from '../../components/user/PointBalanceCard';
import PointHistoryList from '../../components/user/PointHistoryList';
import SectionTitle from '../../components/common/SectionTitle';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { pointGuide } from '../../data/mockGuides';

export default function MyPointsPage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { pointHistories, getUserById } = useAppData();

  const liveUser = getUserById(currentUser.id) || currentUser;

  const myHistories = useMemo(
    () =>
      pointHistories
        .filter((h) => h.userId === currentUser.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [pointHistories, currentUser.id]
  );

  return (
    <div className="page-container subpage">
      <button type="button" className="back-link" onClick={() => navigate('/mypage')}>
        <ArrowLeft size={18} /> 마이 페이지
      </button>
      <h1 className="page-title">포인트 내역</h1>

      <PointBalanceCard balance={liveUser.pointBalance} histories={myHistories} />

      <section className="point-guide">
        <h2 className="point-guide-title">
          <Info size={16} /> {pointGuide.title}
        </h2>
        <ul className="point-guide-list">
          {pointGuide.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mypage-section" style={{ marginTop: 24 }}>
        <SectionTitle>포인트 사용 이력</SectionTitle>
        <PointHistoryList histories={myHistories} />
      </section>
    </div>
  );
}
