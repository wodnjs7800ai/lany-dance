import { homeNotices } from '../../data/mockNotices';
import { formatDate } from '../../utils/formatDate';

// Home notices shown as static expanded cards (tag / date / title / body).
export default function NoticeSection() {
  if (homeNotices.length === 0) return null;
  return (
    <div className="notice-cards">
      {homeNotices.map((n) => (
        <article key={n.id} className="notice-card">
          <div className="notice-card-top">
            <span className="notice-card-tag">{n.tag}</span>
            <span className="notice-card-date">{formatDate(n.createdAt)}</span>
          </div>
          <h3 className="notice-card-title">{n.title}</h3>
          <p className="notice-card-body">{n.body}</p>
        </article>
      ))}
    </div>
  );
}
