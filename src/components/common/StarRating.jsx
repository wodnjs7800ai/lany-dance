import { Star, StarHalf } from 'lucide-react';

// Read-only 5-star rating display (supports halves).
export default function StarRating({ value = 0, size = 16 }) {
  const stars = [];
  for (let i = 1; i <= 5; i += 1) {
    if (value >= i) {
      stars.push(<Star key={i} size={size} className="star is-full" fill="currentColor" />);
    } else if (value >= i - 0.5) {
      stars.push(<StarHalf key={i} size={size} className="star is-full" fill="currentColor" />);
    } else {
      stars.push(<Star key={i} size={size} className="star" />);
    }
  }
  return <span className="star-rating">{stars}</span>;
}
