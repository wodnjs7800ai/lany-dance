import { MapPin, Navigation } from 'lucide-react';

// External map link buttons (Kakao / Naver / directions).
// Buttons are hidden when the matching URL is empty.
export default function MapLinkButtons({ location }) {
  if (!location) return null;
  const { kakaoMapUrl, naverMapUrl, kakaoDirectionUrl, naverDirectionUrl } = location;
  const directionUrl = kakaoDirectionUrl || naverDirectionUrl;

  return (
    <div className="map-actions">
      {kakaoMapUrl && (
        <a
          className="map-link map-link--kakao"
          href={kakaoMapUrl}
          target="_blank"
          rel="noreferrer"
        >
          <MapPin size={16} /> 카카오지도에서 보기
        </a>
      )}
      {naverMapUrl && (
        <a
          className="map-link map-link--naver"
          href={naverMapUrl}
          target="_blank"
          rel="noreferrer"
        >
          <MapPin size={16} /> 네이버지도에서 보기
        </a>
      )}
      {directionUrl && (
        <a className="map-link" href={directionUrl} target="_blank" rel="noreferrer">
          <Navigation size={16} /> 길찾기 열기
        </a>
      )}
    </div>
  );
}
