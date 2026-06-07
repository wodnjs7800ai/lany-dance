import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
const toKey = (y, m, d) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

// Month calendar marking days that have classes. Tapping a day selects it.
export default function ClassCalendar({ classes, selectedDate, onSelectDate }) {
  // Map "YYYY-MM-DD" -> classes on that day.
  const byDate = useMemo(() => {
    const map = {};
    classes.forEach((c) => {
      if (!c.date) return;
      (map[c.date] = map[c.date] || []).push(c);
    });
    return map;
  }, [classes]);

  // Start on the month of the first dated class (fallback: today).
  const initial = useMemo(() => {
    const firstDated = classes.find((c) => c.date);
    const base = firstDated ? new Date(firstDated.date) : new Date();
    return { year: base.getFullYear(), month: base.getMonth() };
  }, [classes]);

  const [view, setView] = useState(initial);

  const { year, month } = view;
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);

  const move = (delta) => {
    const next = new Date(year, month + delta, 1);
    setView({ year: next.getFullYear(), month: next.getMonth() });
  };

  return (
    <div className="calendar">
      <div className="calendar-head">
        <button type="button" className="calendar-nav" onClick={() => move(-1)}>
          <ChevronLeft size={18} /> 이전
        </button>
        <strong>
          {year}년 {month + 1}월
        </strong>
        <button type="button" className="calendar-nav" onClick={() => move(1)}>
          다음 <ChevronRight size={18} />
        </button>
      </div>

      <div className="calendar-weekdays">
        {WEEKDAYS.map((w, i) => (
          <span key={w} className={i === 0 ? 'is-sun' : i === 6 ? 'is-sat' : ''}>
            {w}
          </span>
        ))}
      </div>

      <div className="calendar-grid">
        {cells.map((d, i) => {
          if (d === null) return <span key={`e-${i}`} className="calendar-cell is-empty" />;
          const key = toKey(year, month, d);
          const dayClasses = byDate[key];
          const dow = (firstDay + d - 1) % 7;
          const isSelected = selectedDate === key;
          return (
            <button
              key={key}
              type="button"
              className={[
                'calendar-cell',
                dayClasses ? 'has-class' : '',
                isSelected ? 'is-selected' : '',
                dow === 0 ? 'is-sun' : dow === 6 ? 'is-sat' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => onSelectDate(isSelected ? null : key)}
            >
              <span className="calendar-date">{d}</span>
              {/* always render the slot so the date stays in the same position */}
              <span className={`calendar-mark ${dayClasses ? '' : 'is-hidden'}`.trim()}>
                {dayClasses ? dayClasses.length : ''}
              </span>
            </button>
          );
        })}
      </div>

      <p className="calendar-help">날짜를 탭하면 해당 날 수업만 볼 수 있어요</p>
    </div>
  );
}
