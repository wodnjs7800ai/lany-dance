import { useMemo, useState } from 'react';
import { Search, List, CalendarDays } from 'lucide-react';
import ClassTypeTabs from '../../components/user/ClassTypeTabs';
import ClassCard from '../../components/user/ClassCard';
import WeekClassCard from '../../components/user/WeekClassCard';
import ClassCalendar from '../../components/user/ClassCalendar';
import EmptyState from '../../components/common/EmptyState';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { useRegisterFlow } from '../../hooks/useRegisterFlow';
import { CLASS_STATUS, CLASS_TYPE } from '../../utils/constants';
import { isMultiWeek } from '../../utils/classStatus';

export default function ClassRegistrationPage() {
  const { classes, isRegistered } = useAppData();
  const { currentUser } = useAuth();
  const { startRegister } = useRegisterFlow();
  const [filter, setFilter] = useState(CLASS_TYPE.ONEDAY);
  const [keyword, setKeyword] = useState('');
  const [view, setView] = useState('list'); // 'list' | 'calendar'
  const [selectedDate, setSelectedDate] = useState(null);

  const visible = useMemo(
    () => classes.filter((c) => c.status !== CLASS_STATUS.HIDDEN),
    [classes]
  );

  // Per-category counts for the tabs.
  const counts = useMemo(() => {
    const acc = {};
    visible.forEach((c) => {
      acc[c.classType] = (acc[c.classType] || 0) + 1;
    });
    return acc;
  }, [visible]);

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return visible
      .filter((c) => c.classType === filter)
      .filter(
        (c) =>
          !kw ||
          c.songTitle.toLowerCase().includes(kw) ||
          c.artist.toLowerCase().includes(kw)
      );
  }, [visible, filter, keyword]);

  const list = useMemo(() => {
    if (view === 'calendar' && selectedDate) {
      return filtered.filter((c) => c.date === selectedDate);
    }
    return filtered;
  }, [filtered, view, selectedDate]);

  const renderCard = (classItem, index) => {
    const registered = currentUser
      ? isRegistered(currentUser.id, classItem.id)
      : false;
    if (isMultiWeek(classItem)) {
      return (
        <WeekClassCard
          key={classItem.id}
          classItem={classItem}
          index={index}
          alreadyRegistered={registered}
          onRegister={startRegister}
        />
      );
    }
    return (
      <ClassCard
        key={classItem.id}
        classItem={classItem}
        index={index}
        alreadyRegistered={registered}
        onRegister={startRegister}
      />
    );
  };

  return (
    <div className="page-container register-page">
      <div className="reg-head-row">
        <h1 className="reg-heading">🎵 수업 예약</h1>
        <div className="view-toggle">
          <button
            type="button"
            className={view === 'list' ? 'view-toggle-btn is-active' : 'view-toggle-btn'}
            onClick={() => setView('list')}
            aria-label="리스트 보기"
          >
            <List size={18} />
          </button>
          <button
            type="button"
            className={view === 'calendar' ? 'view-toggle-btn is-active' : 'view-toggle-btn'}
            onClick={() => setView('calendar')}
            aria-label="달력 보기"
          >
            <CalendarDays size={18} />
          </button>
        </div>
      </div>

      <ClassTypeTabs value={filter} onChange={setFilter} counts={counts} />

      <div className="reg-search">
        <Search size={16} />
        <input
          type="text"
          placeholder="곡·가수명 검색"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>

      {view === 'calendar' && (
        <ClassCalendar
          classes={filtered}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />
      )}

      {list.length === 0 ? (
        <EmptyState message="조건에 맞는 수업이 없어요." />
      ) : (
        <div className="cc-list">{list.map(renderCard)}</div>
      )}
    </div>
  );
}
