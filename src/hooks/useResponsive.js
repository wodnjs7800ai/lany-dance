import { useEffect, useState } from 'react';

// Returns booleans for the current breakpoint (mobile-first).
export function useResponsive() {
  const getState = () => {
    const width = typeof window !== 'undefined' ? window.innerWidth : 1024;
    return { isMobile: width < 768, isDesktop: width >= 768, width };
  };

  const [state, setState] = useState(getState);

  useEffect(() => {
    const onResize = () => setState(getState());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return state;
}
