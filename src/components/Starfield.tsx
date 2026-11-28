import { useEffect, useMemo, useState } from 'react';

interface StarfieldProps {
  density?: number;
}

const isMobileDevice = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia('(max-width: 768px)').matches || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent));

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Starfield({ density = 240 }: StarfieldProps) {
  const [mobile, setMobile] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setMobile(isMobileDevice());
    setReduced(prefersReducedMotion());
  }, []);

  const stars = useMemo(() => {
    const count = mobile ? Math.min(density, 80) : density;
    return Array.from({ length: count }).map(() => {
      const isBright = Math.random() > 0.9;
      const size = isBright ? Math.random() * 1.4 + 1.1 : Math.random() * 1.1 + 0.35;

      return {
        x: Math.random() * 100,
        y: Math.random() * 100,
        size,
        delay: Math.random() * 5,
        duration: Math.random() * 4 + 3,
        opacity: isBright ? Math.random() * 0.3 + 0.65 : Math.random() * 0.4 + 0.2,
      };
    });
  }, [density, mobile]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {stars.map((s, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: s.opacity,
            animation: reduced ? undefined : `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
      {/* subtle nebula glow — static, no blur filter */}
      <div
        className="absolute top-[20%] left-[10%] w-[400px] h-[400px] rounded-full opacity-[0.07]"
        style={{ background: 'radial-gradient(circle, rgba(59,108,183,0.35) 0%, rgba(59,108,183,0.12) 40%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[15%] right-[5%] w-[500px] h-[500px] rounded-full opacity-[0.05]"
        style={{ background: 'radial-gradient(circle, rgba(196,74,46,0.35) 0%, rgba(196,74,46,0.12) 40%, transparent 70%)' }}
      />
    </div>
  );
}
