import { useNavigate } from 'react-router-dom';
import Avatar from '../common/Avatar';
import CoverImage from '../common/CoverImage';

// Cover index used to vary the gradient theme per card.
const COVER_THEMES = ['cover--blue', 'cover--rose', 'cover--dark', 'cover--purple'];

// Compact card for the "HOT K-POP lineup" section on the main page.
export default function LineupCard({ classItem, index = 0 }) {
  const navigate = useNavigate();
  const theme = COVER_THEMES[index % COVER_THEMES.length];

  return (
    <button
      type="button"
      className="lineup-card"
      onClick={() => navigate(`/classes/${classItem.id}`)}
    >
      <div className={`lineup-card-cover ${theme}`}>
        <CoverImage src={classItem.thumbnailImage} alt={classItem.songTitle} />
        <span className="lineup-card-cover-title">{classItem.songTitle}</span>
        <span className="lineup-card-cover-artist">{classItem.artist}</span>
      </div>
      <div className="lineup-card-body">
        <h3 className="lineup-card-title">{classItem.songTitle}</h3>
        <p className="lineup-card-artist">{classItem.artist}</p>
        <div className="lineup-card-instructor">
          <Avatar name={classItem.instructorName} src={classItem.instructorImage} size={20} />
          <span>강사 {classItem.instructorName}</span>
        </div>
      </div>
    </button>
  );
}
