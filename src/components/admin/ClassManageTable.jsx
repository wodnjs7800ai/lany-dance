import { Pencil, Users, Trash2 } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import {
  CLASS_TYPE_LABEL,
  CLASS_STATUS_LABEL,
} from '../../utils/constants';
import { deriveStatus } from '../../utils/classStatus';
import { formatPoint } from '../../utils/formatPoint';
import { formatDate, formatTimeRange } from '../../utils/formatDate';

// Class list: table on desktop, cards on mobile.
export default function ClassManageTable({ classes, onEdit, onApplicants, onDelete }) {
  return (
    <>
      <table className="admin-table class-manage-desktop">
        <thead>
          <tr>
            <th>강좌</th>
            <th>유형</th>
            <th>일정</th>
            <th>장소</th>
            <th>포인트</th>
            <th>정원/신청</th>
            <th>상태</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((c) => {
            const status = deriveStatus(c);
            return (
              <tr key={c.id}>
                <td>
                  {c.artist} - {c.songTitle}
                </td>
                <td>{CLASS_TYPE_LABEL[c.classType]}</td>
                <td>
                  {c.date
                    ? `${formatDate(c.date)} ${formatTimeRange(c.startTime, c.endTime)}`
                    : '협의'}
                </td>
                <td>{c.location?.name}</td>
                <td>{c.pricePoint == null ? '문의' : formatPoint(c.pricePoint)}</td>
                <td>
                  {c.registeredCount}/{c.capacity}
                </td>
                <td>
                  <Badge tone={status}>{CLASS_STATUS_LABEL[status]}</Badge>
                </td>
                <td>
                  <div className="class-manage-actions">
                    <button type="button" className="icon-btn" onClick={() => onEdit(c)} title="수정">
                      <Pencil size={16} />
                    </button>
                    <button type="button" className="icon-btn" onClick={() => onApplicants(c)} title="신청자 보기">
                      <Users size={16} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-btn--danger"
                      onClick={() => onDelete(c)}
                      title="삭제"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <ul className="class-manage-card-list">
        {classes.map((c) => {
          const status = deriveStatus(c);
          return (
            <li key={c.id} className="class-manage-card card">
              <div className="member-card-head">
                <strong>
                  {c.artist} - {c.songTitle}
                </strong>
                <Badge tone={status}>{CLASS_STATUS_LABEL[status]}</Badge>
              </div>
              <p className="member-card-row">
                {CLASS_TYPE_LABEL[c.classType]} ·{' '}
                {c.date ? formatDate(c.date) : '협의'} · {c.location?.name}
              </p>
              <p className="member-card-row">
                {c.pricePoint == null ? '문의' : formatPoint(c.pricePoint)} · 신청 {c.registeredCount}/
                {c.capacity}
              </p>
              <div className="class-manage-card-actions">
                <Button variant="outline" size="sm" onClick={() => onEdit(c)}>
                  수정
                </Button>
                <Button variant="outline" size="sm" onClick={() => onApplicants(c)}>
                  신청자
                </Button>
                <Button variant="danger" size="sm" onClick={() => onDelete(c)}>
                  삭제
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
