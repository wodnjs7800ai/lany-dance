import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';
import {
  REGISTRATION_STATUS_LABEL,
  REGISTRATION_STATUS,
} from '../../utils/constants';
import { formatPoint } from '../../utils/formatPoint';
import { formatDateTime } from '../../utils/formatDate';

const tone = (status) => {
  if (status === REGISTRATION_STATUS.CANCELLED) return 'closed';
  if (status === REGISTRATION_STATUS.COMPLETED) return 'closed';
  return 'open';
};

// Applicant rows for a class.
export default function ApplicantList({ applicants }) {
  if (applicants.length === 0) {
    return <EmptyState message="신청자가 없어요." />;
  }
  return (
    <table className="admin-table applicant-table">
      <thead>
        <tr>
          <th>회원명</th>
          <th>연락처</th>
          <th>신청일</th>
          <th>사용 포인트</th>
          <th>상태</th>
        </tr>
      </thead>
      <tbody>
        {applicants.map(({ registration, user }) => (
          <tr key={registration.id}>
            <td>{user?.name ?? '-'}</td>
            <td>{user?.phone ?? '-'}</td>
            <td>{formatDateTime(registration.registeredAt)}</td>
            <td>{formatPoint(registration.usedPoint)}</td>
            <td>
              <Badge tone={tone(registration.status)}>
                {REGISTRATION_STATUS_LABEL[registration.status]}
              </Badge>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
