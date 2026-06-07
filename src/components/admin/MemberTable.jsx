import Button from '../common/Button';
import Badge from '../common/Badge';
import {
  PROVIDER_LABEL,
  MEMBER_STATUS,
  MEMBER_STATUS_LABEL,
} from '../../utils/constants';
import { formatPoint } from '../../utils/formatPoint';
import { formatDate } from '../../utils/formatDate';

const statusTone = (status) =>
  status === MEMBER_STATUS.ACTIVE ? 'open' : 'closed';

// Member list: table on desktop, card list on mobile (CSS controls which shows).
export default function MemberTable({ members, recentClassByUser, onAdjust }) {
  return (
    <>
      {/* Desktop table */}
      <table className="admin-table member-table-desktop">
        <thead>
          <tr>
            <th>회원명</th>
            <th>가입 경로</th>
            <th>연락처</th>
            <th>가입일</th>
            <th>보유 포인트</th>
            <th>최근 신청 수업</th>
            <th>상태</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.id}>
              <td>{m.name}</td>
              <td>{PROVIDER_LABEL[m.provider] ?? '-'}</td>
              <td>{m.phone}</td>
              <td>{formatDate(m.joinedAt)}</td>
              <td>{formatPoint(m.pointBalance)}</td>
              <td>{recentClassByUser[m.id] ?? '-'}</td>
              <td>
                <Badge tone={statusTone(m.status)}>{MEMBER_STATUS_LABEL[m.status]}</Badge>
              </td>
              <td>
                <Button variant="outline" size="sm" onClick={() => onAdjust(m)}>
                  포인트 조정
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile cards */}
      <ul className="member-card-list">
        {members.map((m) => (
          <li key={m.id} className="member-card card">
            <div className="member-card-head">
              <strong>{m.name}</strong>
              <Badge tone={statusTone(m.status)}>{MEMBER_STATUS_LABEL[m.status]}</Badge>
            </div>
            <p className="member-card-row">
              {PROVIDER_LABEL[m.provider]} · {m.phone}
            </p>
            <p className="member-card-row">가입 {formatDate(m.joinedAt)}</p>
            <p className="member-card-row member-card-point">
              {formatPoint(m.pointBalance)}
            </p>
            <Button variant="outline" size="sm" block onClick={() => onAdjust(m)}>
              포인트 조정
            </Button>
          </li>
        ))}
      </ul>
    </>
  );
}
