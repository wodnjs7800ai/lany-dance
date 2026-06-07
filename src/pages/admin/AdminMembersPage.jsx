import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import MemberTable from '../../components/admin/MemberTable';
import PointAdjustModal from '../../components/admin/PointAdjustModal';
import SelectBox from '../../components/common/SelectBox';
import EmptyState from '../../components/common/EmptyState';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';

const SORT_OPTIONS = [
  { value: 'recent', label: '최근 가입순' },
  { value: 'pointDesc', label: '포인트 많은 순' },
  { value: 'pointAsc', label: '포인트 적은 순' },
];

export default function AdminMembersPage() {
  const { users, registrations, classes, pointHistories, adjustPoint } = useAppData();
  const { showToast } = useToast();
  const [keyword, setKeyword] = useState('');
  const [sort, setSort] = useState('recent');
  const [target, setTarget] = useState(null);

  // Most recent registered class label per user.
  const recentClassByUser = useMemo(() => {
    const map = {};
    [...registrations]
      .sort((a, b) => new Date(a.registeredAt) - new Date(b.registeredAt))
      .forEach((r) => {
        const classItem = classes.find((c) => c.id === r.classId);
        if (classItem) map[r.userId] = `${classItem.artist} - ${classItem.songTitle}`;
      });
    return map;
  }, [registrations, classes]);

  const members = useMemo(() => {
    let list = users.filter((u) => u.role === 'user');
    if (keyword.trim()) {
      const kw = keyword.trim().toLowerCase();
      list = list.filter(
        (u) => u.name.toLowerCase().includes(kw) || u.phone.includes(kw)
      );
    }
    list = [...list].sort((a, b) => {
      if (sort === 'pointDesc') return b.pointBalance - a.pointBalance;
      if (sort === 'pointAsc') return a.pointBalance - b.pointBalance;
      return new Date(b.joinedAt) - new Date(a.joinedAt);
    });
    return list;
  }, [users, keyword, sort]);

  const targetHistories = useMemo(
    () =>
      target
        ? pointHistories
            .filter((h) => h.userId === target.id)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        : [],
    [target, pointHistories]
  );

  // Keep the modal's member in sync with live balance after an adjustment.
  const liveTarget = target ? users.find((u) => u.id === target.id) : null;

  const handleSubmit = ({ userId, type, amount, reason }) => {
    adjustPoint(userId, type, amount, reason);
    showToast('포인트가 조정되었어요.', 'success');
    setTarget(null);
  };

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">회원관리</h1>

      <div className="admin-toolbar">
        <div className="admin-search">
          <Search size={16} />
          <input
            className="admin-search-input"
            placeholder="이름 또는 전화번호 검색"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
        <SelectBox
          options={SORT_OPTIONS}
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="admin-sort"
        />
      </div>

      {members.length === 0 ? (
        <EmptyState message="검색 결과가 없어요." />
      ) : (
        <MemberTable
          members={members}
          recentClassByUser={recentClassByUser}
          onAdjust={setTarget}
        />
      )}

      <PointAdjustModal
        open={Boolean(target)}
        member={liveTarget}
        histories={targetHistories}
        onClose={() => setTarget(null)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
