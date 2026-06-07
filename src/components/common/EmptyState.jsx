import { Inbox } from 'lucide-react';

// Placeholder shown when a list has no items.
export default function EmptyState({ icon: Icon = Inbox, message = '내용이 없습니다.', children }) {
  return (
    <div className="empty-state">
      <Icon size={36} strokeWidth={1.5} />
      <p>{message}</p>
      {children}
    </div>
  );
}
