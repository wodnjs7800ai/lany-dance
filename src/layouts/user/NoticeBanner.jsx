import { useNavigate } from 'react-router-dom';
import { Megaphone } from 'lucide-react';
import { latestNotice } from '../../data/mockNotices';

// Top banner showing the latest notice title. Tapping goes to the main
// (notice) page.
export default function NoticeBanner() {
  const navigate = useNavigate();
  if (!latestNotice) return null;
  return (
    <button type="button" className="notice-banner" onClick={() => navigate('/')}>
      <Megaphone size={14} />
      <span className="notice-banner-text">{latestNotice.title}</span>
    </button>
  );
}
