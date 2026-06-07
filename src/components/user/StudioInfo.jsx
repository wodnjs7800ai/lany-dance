import { MapPin, Clock, Instagram, Youtube, ChevronRight, Heart } from 'lucide-react';
import { mockStudio } from '../../data/mockStudio';

// Clean icon-row list for studio location / hours / socials.
export default function StudioInfo() {
  const { links, address, operatingHours, footerText } = mockStudio;

  const rows = [
    { icon: MapPin, label: address, href: links.instagram, external: false },
    { icon: Clock, label: operatingHours, href: null },
    { icon: Instagram, label: 'Instagram', href: links.instagram, external: true, brand: 'ig' },
    { icon: Youtube, label: 'YouTube', href: links.youtube, external: true, brand: 'yt' },
  ];

  return (
    <section className="studio-info">
      <ul className="studio-info-list">
        {rows.map(({ icon: Icon, label, href, external, brand }) => {
          const content = (
            <>
              <span className={`studio-info-icon ${brand ? `studio-info-icon--${brand}` : ''}`.trim()}>
                <Icon size={18} />
              </span>
              <span className="studio-info-label">{label}</span>
              {href && <ChevronRight size={18} className="studio-info-chevron" />}
            </>
          );
          if (href) {
            return (
              <li key={label}>
                <a href={href} target={external ? '_blank' : undefined} rel="noreferrer">
                  {content}
                </a>
              </li>
            );
          }
          return (
            <li key={label}>
              <div className="studio-info-static">{content}</div>
            </li>
          );
        })}
      </ul>
      <p className="studio-info-footer">
        <Heart size={15} /> {footerText}
      </p>
    </section>
  );
}
