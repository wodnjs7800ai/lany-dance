import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

// Hero image slides (swipeable, auto-advancing).
const SLIDES = [
  { src: '/img/profile.png', position: '72% center' },
  { src: '/img/profile_1.png', position: 'center' },
];

const AUTO_MS = 5000;
const SWIPE_THRESHOLD = 40;

export default function HeroSection() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  const goTo = (i) => setIndex((i + SLIDES.length) % SLIDES.length);

  // Auto-advance every 5s; restarts whenever the index changes (incl. manual).
  useEffect(() => {
    const timer = setTimeout(() => goTo(index + 1), AUTO_MS);
    return () => clearTimeout(timer);
  }, [index]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta <= -SWIPE_THRESHOLD) goTo(index + 1);
    else if (delta >= SWIPE_THRESHOLD) goTo(index - 1);
    touchStartX.current = null;
  };

  return (
    <section className="hero">
      <div
        className="hero-track"
        style={{ transform: `translateX(-${index * 100}%)` }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {SLIDES.map((slide) => (
          <div
            key={slide.src}
            className="hero-slide"
            style={{ backgroundImage: `url('${slide.src}')`, backgroundPosition: slide.position }}
          >
            <span className="hero-overlay" />
          </div>
        ))}
      </div>

      <div className="hero-content">
        <span className="hero-tag">K-POP DANCE STUDIO</span>
        <h1 className="hero-title">
          나를 바꾸는
          <br />
          1시간, <span className="hero-accent">라니댄스</span>
        </h1>
        <p className="hero-sub">K-POP으로 완성하는 나만의 자신감</p>
        <button type="button" className="hero-cta" onClick={() => navigate('/register')}>
          지금 수강신청하기 <ChevronRight size={18} />
        </button>
      </div>

      <div className="hero-dots">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            className={i === index ? 'hero-dot is-active' : 'hero-dot'}
            onClick={() => goTo(i)}
            aria-label={`${i + 1}번째 슬라이드`}
          />
        ))}
      </div>
    </section>
  );
}
