import { useEffect, useRef } from 'react';

export default function LiquidCursor() {
  const orbRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (window.innerWidth <= 900) return undefined;

    document.documentElement.classList.add('liquid-cursor-active');
    const orb = orbRef.current;

    const onMove = (e) => {
      if (!orb) return;
      orb.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      orb.classList.remove('cursor-hidden');
      const interactive = e.target.closest('a, button, input, textarea, [role="button"]');
      orb.classList.toggle('hover', Boolean(interactive));
    };

    const onDown = () => orb?.classList.add('pressed');
    const onUp = () => orb?.classList.remove('pressed');
    const onLeave = () => orb?.classList.add('cursor-hidden');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.documentElement.classList.remove('liquid-cursor-active');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <div ref={orbRef} className="liquid-cursor cursor-hidden" aria-hidden="true" />;
}
