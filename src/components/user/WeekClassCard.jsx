import { useNavigate } from 'react-router-dom';
import { CalendarDays, MapPin, Music, Check } from 'lucide-react';
import StarRating from '../common/StarRating';
import CoverImage from '../common/CoverImage';
import { CLASS_TYPE_LABEL } from '../../utils/constants';
import { getRemainingSeats } from '../../utils/classStatus';
import { formatPoint } from '../../utils/formatPoint';
import { formatDate } from '../../utils/formatDate';

// Horizontal card for N주 클래스 (thumbnail left, package + per-week info right).
export default function WeekClassCard({ classItem, alreadyRegistered, onRegister }) {
  const navigate = useNavigate();
  const goDetail = () => navigate(`/classes/${classItem.id}`);

  return (
    <article className="cc cc--row cc--week">
      <button type="button" className="cc-thumb cover--dark" onClick={goDetail}>
        <CoverImage src={classItem.thumbnailImage} alt={classItem.songTitle} />
      </button>

      <div className="cc-body">
        <div className="cc-top">
          <span className="cc-badge cc-badge--week">{CLASS_TYPE_LABEL[classItem.classType]}</span>
          <span className="cc-subbadge">{classItem.weeksLabel}</span>
          <StarRating value={classItem.rating} size={14} />
        </div>

        <h3 className="cc-title" onClick={goDetail}>
          {classItem.artist} - {classItem.songTitle} &lt;{classItem.weeksLabel}반&gt;
        </h3>

        <ul className="week-list">
          {classItem.sessions.map((s) => (
            <li key={s.week} className={`week-item ${alreadyRegistered ? 'is-done' : ''}`.trim()}>
              <div className="week-item-head">
                <span className="week-label">
                  {s.week}주차 {alreadyRegistered && <Check size={13} />}
                </span>
                <span className="week-remain">잔여 {getRemainingSeats(s)}</span>
              </div>
              <p className="week-meta">
                <CalendarDays size={13} />
                {formatDate(s.date)} {s.startTime} <MapPin size={13} /> {s.location?.name}
                <Music size={13} /> {s.musicRange}
              </p>
            </li>
          ))}
        </ul>

        <div className="cc-week-footer">
          <span className="cc-price">
            {formatPoint(classItem.pricePerWeek)} <small>/1주차</small>
          </span>
          <div className="cc-package">
            <span className="cc-discount">
              {classItem.weeksLabel} 패키지 {formatPoint(classItem.packageDiscount)} 할인
            </span>
            <span className="cc-package-price">→ {formatPoint(classItem.packagePrice)}</span>
          </div>
        </div>

        <div className="cc-week-action">
          {alreadyRegistered ? (
            <button type="button" className="cc-btn cc-btn--done" disabled>
              <Check size={15} /> 전 주차 신청 완료
            </button>
          ) : (
            <button type="button" className="cc-btn" onClick={() => onRegister(classItem)}>
              패키지 신청
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
