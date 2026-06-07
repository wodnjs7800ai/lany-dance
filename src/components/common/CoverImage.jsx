import { useState } from 'react';

// Renders a cover photo on top of its parent's gradient background.
// If the image is missing or fails to load, nothing renders and the
// underlying gradient (with its text) shows through.
export default function CoverImage({ src, alt = '', overlay = true }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <>
      <img
        className="cover-img"
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
      />
      {overlay && <span className="cover-img-overlay" />}
    </>
  );
}
