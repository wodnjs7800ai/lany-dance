import { useMemo } from 'react';
import { Users, UserPlus, CalendarDays, Coins, ClipboardList, Wallet } from 'lucide-react';
import AdminStatCard from '../../components/admin/AdminStatCard';
import SectionTitle from '../../components/common/SectionTitle';
import { useAppData } from '../../context/AppDataContext';
import { CLASS_STATUS, REGISTRATION_STATUS } from '../../utils/constants';
import { formatPoint } from '../../utils/formatPoint';
import { formatDate, formatDateTime } from '../../utils/formatDate';

const RECENT_JOIN_DAYS = 7;

export default function AdminDashboardPage() {
  const { users, classes, registrations } = useAppData();

  const stats = useMemo(() => {
    const now = new Date();
    const recentMembers = users.filter((u) => {
      const diff = (now - new Date(u.joinedAt)) / (1000 * 60 * 60 * 24);
      return diff <= RECENT_JOIN_DAYS;
    });
    const activeClasses = classes.filter((c) => c.status !== CLASS_STATUS.HIDDEN);
    const todayStr = now.toISOString().slice(0, 10);
    const todayClasses = classes.filter((c) => c.date === todayStr);
    const activeRegs = registrations.filter(
      (r) => r.status === REGISTRATION_STATUS.REGISTERED
    );
    const totalPoints = users.reduce((sum, u) => sum + u.pointBalance, 0);
    return {
      totalMembers: users.length,
      recentMembers: recentMembers.length,
      totalClasses: activeClasses.length,
      todayClasses: todayClasses.length,
      totalRegs: activeRegs.length,
      totalPoints,
    };
  }, [users, classes, registrations]);

  const recentMembers = useMemo(
    () =>
      [...users]
        .sort((a, b) => new Date(b.joinedAt) - new Date(a.joinedAt))
        .slice(0, 5),
    [users]
  );

  const recentRegs = useMemo(
    () =>
      [...registrations]
        .sort((a, b) => new Date(b.registeredAt) - new Date(a.registeredAt))
        .slice(0, 5)
        .map((r) => ({
          registration: r,
          user: users.find((u) => u.id === r.userId),
          classItem: classes.find((c) => c.id === r.classId),
        })),
    [registrations, users, classes]
  );

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">대시보드</h1>

      <div className="admin-stat-grid">
        <AdminStatCard label="전체 회원 수" value={`${stats.totalMembers}명`} icon={Users} />
        <AdminStatCard label="최근 가입 회원" value={`${stats.recentMembers}명`} icon={UserPlus} />
        <AdminStatCard label="개설 강좌 수" value={`${stats.totalClasses}개`} icon={CalendarDays} />
        <AdminStatCard label="오늘 예정 수업" value={`${stats.todayClasses}개`} icon={CalendarDays} />
        <AdminStatCard label="총 신청 건수" value={`${stats.totalRegs}건`} icon={ClipboardList} />
        <AdminStatCard label="총 포인트 잔액" value={formatPoint(stats.totalPoints)} icon={Wallet} />
      </div>

      <div className="admin-dashboard-cols">
        <section className="admin-card card">
          <SectionTitle>최근 가입 회원</SectionTitle>
          <table className="admin-table">
            <thead>
              <tr>
                <th>이름</th>
                <th>연락처</th>
                <th>가입일</th>
                <th>보유 포인트</th>
              </tr>
            </thead>
            <tbody>
              {recentMembers.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.phone}</td>
                  <td>{formatDate(u.joinedAt)}</td>
                  <td>{formatPoint(u.pointBalance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="admin-card card">
          <SectionTitle>최근 수강신청</SectionTitle>
          <table className="admin-table">
            <thead>
              <tr>
                <th>회원명</th>
                <th>강좌</th>
                <th>사용 포인트</th>
                <th>신청일</th>
              </tr>
            </thead>
            <tbody>
              {recentRegs.map(({ registration, user, classItem }) => (
                <tr key={registration.id}>
                  <td>{user?.name ?? '-'}</td>
                  <td>{classItem ? `${classItem.artist} - ${classItem.songTitle}` : '-'}</td>
                  <td>{formatPoint(registration.usedPoint)}</td>
                  <td>{formatDateTime(registration.registeredAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
