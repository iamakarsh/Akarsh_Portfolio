import { useEffect, useRef, useState } from 'react';

const CHARS = '!<>-_\\/[]{}—=+*^?#01';

export function useTextScramble(targetText) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(targetText);
  const hasRun = useRef(false);

  useEffect(() => {
    setDisplay(targetText);
    hasRun.current = false;
  }, [targetText]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasRun.current) return;
        hasRun.current = true;

        let frame = 0;
        const totalFrames = Math.max(18, targetText.length * 1.4);
        const interval = setInterval(() => {
          frame += 1;
          const progress = frame / totalFrames;
          const resolvedCount = Math.floor(progress * targetText.length);

          const next = targetText
            .split('')
            .map((char, idx) => {
              if (char === ' ') return ' ';
              if (idx < resolvedCount) return char;
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join('');

          setDisplay(next);
          if (frame >= totalFrames) {
            clearInterval(interval);
            setDisplay(targetText);
          }
        }, 28);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [targetText]);

  return { ref, display };
}
