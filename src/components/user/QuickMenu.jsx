import { Bell, MessageCircle, FileText, LogOut, ChevronRight } from 'lucide-react';
import { mockStudio } from '../../data/mockStudio';

// Quick menu rows on My Page.
export default function QuickMenu({ onLogout }) {
  const items = [
    { label: '공지사항', icon: Bell, onClick: () => alert('공지사항 준비 중이에요.') },
    {
      label: '1:1 문의',
      icon: MessageCircle,
      onClick: () => window.open(mockStudio.links.instagram, '_blank', 'noreferrer'),
    },
    { label: '이용 약관', icon: FileText, onClick: () => alert('이용약관 준비 중이에요.') },
    { label: '로그아웃', icon: LogOut, onClick: onLogout, danger: true },
  ];

  return (
    <ul className="quick-menu">
      {items.map(({ label, icon: Icon, onClick, danger }) => (
        <li key={label}>
          <button
            type="button"
            className={`quick-menu-item ${danger ? 'is-danger' : ''}`.trim()}
            onClick={onClick}
          >
            <span className="quick-menu-left">
              <Icon size={18} />
              {label}
            </span>
            <ChevronRight size={18} className="quick-menu-chevron" />
          </button>
        </li>
      ))}
    </ul>
  );
}
