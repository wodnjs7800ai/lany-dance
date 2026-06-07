import { useNavigate } from 'react-router-dom';
import { CalendarDays, MapPin, Users, Check } from 'lucide-react';
import StarRating from '../common/StarRating';
import CoverImage from '../common/CoverImage';
import { CLASS_STATUS, CLASS_TYPE_LABEL } from '../../utils/constants';
import { deriveStatus } from '../../utils/classStatus';
import { formatPoint } from '../../utils/formatPoint';
import { formatDate, formatTimeRange } from '../../utils/formatDate';

const COVER_THEMES = ['cover--dark', 'cover--rose', 'cover--blue', 'cover--purple'];

// Horizontal card for 원데이 / 프라이빗 클래스 (thumbnail left, info right).
export default function ClassCard({ classItem, index = 0, alreadyRegistered, onRegister }) {
  const navigate = useNavigate();
  const status = deriveStatus(classItem);
  const theme = COVER_THEMES[index % COVER_THEMES.length];
  const goDetail = () => navigate(`/classes/${classItem.id}`);

  const renderAction = () => {
    if (alreadyRegistered) {
      return (
        <button type="button" className="cc-btn cc-btn--sm cc-btn--done" disabled>
          <Check size={14} /> 신청 완료
        </button>
      );
    }
    if (status === CLASS_STATUS.CLOSED) {
      return (
        <button type="button" className="cc-btn cc-btn--sm cc-btn--closed" disabled>
          마감
        </button>
      );
    }
    return (
      <button type="button" className="cc-btn cc-btn--sm" onClick={() => onRegister(classItem)}>
        바로 신청
      </button>
    );
  };

  return (
    <article className="cc cc--row">
      <button type="button" className={`cc-thumb ${theme}`} onClick={goDetail}>
        <CoverImage src={classItem.thumbnailImage} alt={classItem.songTitle} />
      </button>

      <div className="cc-body">
        <div className="cc-top">
          <span className="cc-badge">{CLASS_TYPE_LABEL[classItem.classType]}</span>
          <StarRating value={classItem.rating} size={14} />
        </div>

        <h3 className="cc-title" onClick={goDetail}>
          {classItem.songTitle} - {classItem.artist}
        </h3>

        <ul className="cc-info">
          <li>
            <CalendarDays size={14} />
            {formatDate(classItem.date)} {formatTimeRange(classItem.startTime, classItem.endTime)}
          </li>
          <li>
            <MapPin size={14} />
            {classItem.location?.name}
            <span className="cc-info-sep">·</span>
            <Users size={14} />
            {classItem.registeredCount}/{classItem.capacity}명
          </li>
        </ul>

        <div className="cc-footer">
          <span className="cc-price">{formatPoint(classItem.pricePoint)}</span>
          {renderAction()}
        </div>
      </div>
    </article>
  );
}
