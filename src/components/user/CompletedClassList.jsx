import { Clock, MapPin } from 'lucide-react';
import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';
import { formatPoint } from '../../utils/formatPoint';
import { formatSchedule } from '../../utils/formatDate';

// Past / completed classes.
export default function CompletedClassList({ items }) {
  if (items.length === 0) {
    return <EmptyState message="수강한 수업이 없어요." />;
  }
  return (
    <ul className="completed-list">
      {items.map(({ registration, classItem }) => (
        <li key={registration.id} className="completed-item card">
          <div className="completed-item-head">
            <h3>
              {classItem.artist} - {classItem.songTitle}
            </h3>
            <Badge tone="closed">수강완료</Badge>
          </div>
          <ul className="registered-item-meta">
            <li>
              <Clock size={14} />
              {formatSchedule(classItem.date, classItem.startTime, classItem.endTime)}
            </li>
            <li>
              <MapPin size={14} />
              {classItem.location?.name}
            </li>
            <li>사용 포인트 {formatPoint(registration.usedPoint)}</li>
          </ul>
        </li>
      ))}
    </ul>
  );
}
