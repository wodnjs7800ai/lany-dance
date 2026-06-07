// Round avatar. Falls back to the first character on a brand gradient when no
// image is available (mock images may not exist yet).
export default function Avatar({ name = '', src, size = 32, className = '' }) {
  const initial = name.trim().charAt(0) || '?';
  const style = { width: size, height: size, fontSize: Math.round(size * 0.42) };

  return (
    <span className={`avatar ${className}`.trim()} style={style}>
      {src ? <img src={src} alt={name} /> : <span className="avatar-initial">{initial}</span>}
    </span>
  );
}
