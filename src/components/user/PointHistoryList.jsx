import { useState } from 'react';
import EmptyState from '../common/EmptyState';
import { formatSignedPoint } from '../../utils/formatPoint';
import { formatDateTime } from '../../utils/formatDate';
import { POINT_TYPE_TABS, POINT_TYPE_LABEL } from '../../utils/constants';

// Point charge / use history with a type filter.
export default function PointHistoryList({ histories }) {
  const [filter, setFilter] = useState('all');
  const filtered = histories.filter((h) => filter === 'all' || h.type === filter);

  return (
    <div className="point-history">
      <div className="filter-tabs filter-tabs--sm">
        {POINT_TYPE_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            className={filter === tab.value ? 'filter-tab is-active' : 'filter-tab'}
            onClick={() => setFilter(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState message="포인트 내역이 없어요." />
      ) : (
        <ul className="point-history-list">
          {filtered.map((h) => (
            <li key={h.id} className="point-history-item">
              <div className="point-history-info">
                <span className="point-history-date">{formatDateTime(h.createdAt)}</span>
                <span className="point-history-title">
                  {h.title || POINT_TYPE_LABEL[h.type]}
                  {h.memo ? ` · ${h.memo}` : ''}
                </span>
              </div>
              <span
                className={`point-history-amount ${h.amount > 0 ? 'is-plus' : 'is-minus'}`}
              >
                {formatSignedPoint(h.amount)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
