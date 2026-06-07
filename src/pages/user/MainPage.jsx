import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import HeroSection from '../../components/user/HeroSection';
import LineupCard from '../../components/user/LineupCard';
import NoticeSection from '../../components/user/NoticeSection';
import FaqSection from '../../components/user/FaqSection';
import { useAppData } from '../../context/AppDataContext';
import { homeNotices } from '../../data/mockNotices';
import { CLASS_STATUS } from '../../utils/constants';

export default function MainPage() {
  const { classes } = useAppData();
  const lineup = classes
    .filter((c) => c.status !== CLASS_STATUS.HIDDEN && c.classType !== 'private')
    .slice(0, 6);

  return (
    <div className="page-container main-page">
      <HeroSection />

      <section className="main-section">
        <div className="main-section-head">
          <h2 className="main-section-title">
            <span className="fire">🔥</span> 이번 주 HOT K-POP 라인업
          </h2>
          <Link to="/register" className="main-section-more">
            더보기 <ChevronRight size={15} />
          </Link>
        </div>
        <div className="lineup-grid">
          {lineup.map((classItem, index) => (
            <LineupCard key={classItem.id} classItem={classItem} index={index} />
          ))}
        </div>
      </section>

      <section className="main-section">
        <div className="main-section-head">
          <h2 className="main-section-title">📢 공지사항</h2>
          <span className="main-section-count">총 {homeNotices.length}건</span>
        </div>
        <NoticeSection />
      </section>

      <section className="main-section">
        <div className="main-section-head">
          <h2 className="main-section-title">💬 자주 묻는 질문</h2>
        </div>
        <FaqSection />
      </section>
    </div>
  );
}
