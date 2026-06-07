import { MapPin } from 'lucide-react';
import MapLinkButtons from './MapLinkButtons';

// Mock map preview. Replace the placeholder with KakaoMapView / NaverMapView
// once real SDK integration is added (see .env.example keys).
export default function MapPreview({ location }) {
  if (!location) return null;
  return (
    <section className="map-preview-card card">
      <div className="map-preview-placeholder">
        <MapPin size={28} />
        <span>지도 미리보기</span>
      </div>
      <div className="map-location-info">
        <strong>{location.name}</strong>
        {location.address && <p>{location.address}</p>}
        {location.placeNote && <p className="map-place-note">{location.placeNote}</p>}
      </div>
      <MapLinkButtons location={location} />
    </section>
  );
}
