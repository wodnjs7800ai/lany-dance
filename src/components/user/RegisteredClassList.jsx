import { QrCode } from 'lucide-react';
import EmptyState from '../common/EmptyState';
import { formatMonthDay, formatWeekday, formatTimeRange } from '../../utils/formatDate';

// Upcoming registered classes as compact rows (rose date | info | actions).
export default function RegisteredClassList({ items, onCancel, onShowQr }) {
  if (items.length === 0) {
    return <EmptyState message="신청한 수업이 없어요." />;
  }
  return (
    <ul className="reg-row-list">
      {items.map(({ registration, classItem }) => (
        <li key={registration.id} className="reg-row">
          <div className="reg-row-date">
            <strong>{formatMonthDay(classItem.date)}</strong>
            <span>{formatWeekday(classItem.date)}</span>
          </div>
          <div className="reg-row-info">
            <span className="reg-row-time">
              {classItem.date
                ? formatTimeRange(classItem.startTime, classItem.endTime)
                : '시간 협의'}
            </span>
            <span className="reg-row-title">
              {classItem.artist} - {classItem.songTitle}
            </span>
            <span className="reg-row-place">{classItem.location?.name}</span>
          </div>
          <div className="reg-row-actions">
            <button type="button" className="reg-chip reg-chip--qr" onClick={() => onShowQr?.(classItem)}>
              <QrCode size={13} /> QR 입장권
            </button>
            <button type="button" className="reg-chip reg-chip--cancel" onClick={() => onCancel(registration)}>
              취소하기
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
