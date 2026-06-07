import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Users, Coins, Music, CalendarRange } from 'lucide-react';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import StarRating from '../../components/common/StarRating';
import MapPreview from '../../components/common/map/MapPreview';
import CoverImage from '../../components/common/CoverImage';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { useRegisterFlow } from '../../hooks/useRegisterFlow';
import { CLASS_TYPE_LABEL, CLASS_STATUS, CLASS_STATUS_LABEL } from '../../utils/constants';
import {
  deriveStatus,
  getRemainingSeats,
  isMultiWeek,
  getClassPrice,
} from '../../utils/classStatus';
import { formatPoint } from '../../utils/formatPoint';
import { formatSchedule } from '../../utils/formatDate';

export default function ClassDetailPage() {
  const { classId } = useParams();
  const navigate = useNavigate();
  const { classes, isRegistered } = useAppData();
  const { currentUser } = useAuth();
  const { startRegister } = useRegisterFlow();

  const classItem = classes.find((c) => c.id === classId);

  if (!classItem) {
    return (
      <div className="page-container">
        <EmptyState message="강좌를 찾을 수 없어요.">
          <Button variant="outline" onClick={() => navigate('/register')}>
            수업 예약으로 돌아가기
          </Button>
        </EmptyState>
      </div>
    );
  }

  const status = deriveStatus(classItem);
  const remaining = getRemainingSeats(classItem);
  const multiweek = isMultiWeek(classItem);
  const alreadyRegistered = currentUser ? isRegistered(currentUser.id, classItem.id) : false;

  const renderAction = () => {
    if (alreadyRegistered) {
      return (
        <Button variant="ghost" block disabled>
          신청 완료
        </Button>
      );
    }
    if (status === CLASS_STATUS.CLOSED) {
      return (
        <Button variant="ghost" block disabled>
          마감
        </Button>
      );
    }
    return (
      <Button variant="primary" block onClick={() => startRegister(classItem)}>
        {multiweek ? '패키지 신청' : '포인트로 수강신청'}
      </Button>
    );
  };

  return (
    <div className="page-container class-detail">
      <button type="button" className="back-link" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> 뒤로
      </button>

      <div className="class-detail-cover">
        <CoverImage src={classItem.thumbnailImage} alt={classItem.songTitle} />
        <span className="class-card-type">{CLASS_TYPE_LABEL[classItem.classType]}</span>
        <Badge tone={status}>{CLASS_STATUS_LABEL[status]}</Badge>
      </div>

      <header className="class-detail-header">
        <h1>
          {classItem.songTitle} - {classItem.artist}
          {multiweek ? ` <${classItem.weeksLabel}반>` : ''}
        </h1>
        <div className="class-detail-subrow">
          <StarRating value={classItem.rating} />
          <span>{classItem.instructorName} · {classItem.levelLabel}</span>
        </div>
        {classItem.note && <p className="class-detail-note">{classItem.note}</p>}
      </header>

      {multiweek ? (
        <section className="class-detail-section">
          <h2>주차별 일정</h2>
          <ul className="week-list">
            {classItem.sessions.map((s) => (
              <li key={s.week} className="week-item">
                <div className="week-item-head">
                  <span className="week-label">{s.week}주차</span>
                  <span className="week-remain">잔여 {getRemainingSeats(s)}</span>
                </div>
                <p className="week-meta">
                  <CalendarRange size={13} /> {formatSchedule(s.date, s.startTime, s.endTime)} ·{' '}
                  {s.location?.name}
                </p>
                <p className="week-meta">
                  <Music size={13} /> {s.musicRange}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <ul className="class-detail-meta">
          <li>
            <Clock size={16} />
            {formatSchedule(classItem.date, classItem.startTime, classItem.endTime)}
          </li>
          <li>
            <MapPin size={16} />
            {classItem.location?.name}
          </li>
          {classItem.musicRange && (
            <li>
              <Music size={16} />
              음원 {classItem.musicRange}
            </li>
          )}
          <li>
            <Users size={16} />
            정원 {classItem.capacity}명 · 신청 {classItem.registeredCount}명 · 잔여 {remaining}명
          </li>
          <li>
            <Coins size={16} />
            {formatPoint(getClassPrice(classItem))}
          </li>
        </ul>
      )}

      <section className="class-detail-section">
        <h2>수업 장소</h2>
        <MapPreview location={classItem.location} />
      </section>

      {classItem.notice && (
        <section className="class-detail-section">
          <h2>주의사항</h2>
          <p>{classItem.notice}</p>
        </section>
      )}

      <div className="class-detail-action">
        {multiweek && (
          <p className="class-detail-package">
            {classItem.weeksLabel} 패키지 {formatPoint(classItem.packageDiscount)} 할인 ·{' '}
            <strong>{formatPoint(classItem.packagePrice)}</strong>
          </p>
        )}
        {renderAction()}
      </div>
    </div>
  );
}
