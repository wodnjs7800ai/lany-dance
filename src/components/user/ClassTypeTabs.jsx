import { Music, User, CalendarRange } from 'lucide-react';
import { CLASS_TYPE, CLASS_TYPE_LABEL, CLASS_TYPE_ORDER } from '../../utils/constants';

const ICONS = {
  [CLASS_TYPE.ONEDAY]: Music,
  [CLASS_TYPE.PRIVATE]: User,
  [CLASS_TYPE.MULTIWEEK]: CalendarRange,
};

// Category tabs (원데이 / 프라이빗 / N주) with per-type counts.
export default function ClassTypeTabs({ value, onChange, counts }) {
  return (
    <div className="cat-tabs">
      {CLASS_TYPE_ORDER.map((type) => {
        const Icon = ICONS[type];
        return (
          <button
            key={type}
            type="button"
            className={value === type ? 'cat-tab is-active' : 'cat-tab'}
            onClick={() => onChange(type)}
          >
            <Icon size={15} />
            {CLASS_TYPE_LABEL[type]}
            <span className="cat-tab-count">{counts[type] ?? 0}</span>
          </button>
        );
      })}
    </div>
  );
}
