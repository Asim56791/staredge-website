import React, { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'view' | 'explore' | 'open' | 'link';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      const shouldEnable = finePointer.matches && !reducedMotion.matches;
      setEnabled(shouldEnable);
      document.body.classList.toggle('custom-cursor-active', shouldEnable);
    };

    evaluate();
    finePointer.addEventListener('change', evaluate);
    reducedMotion.addEventListener('change', evaluate);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      finePointer.removeEventListener('change', evaluate);
      reducedMotion.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorHost) {
        const val = cursorHost.dataset.cursor as CursorMode;
        setMode(val || 'link');
      } else if (target?.closest('a, button, input, select, textarea, [role="button"]')) {
        setMode('link');
      } else {
        setMode('default');
      }
    };

    const onPointerLeave = () => setVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isLabeled = mode === 'view' || mode === 'explore' || mode === 'open';
  const labelText =
    mode === 'view' ? 'VIEW' : mode === 'explore' ? 'EXPLORE' : mode === 'open' ? 'OPEN' : '';

  return (
    <>
      {/* Precision Inner Reticle Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
          visible && !isLabeled ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`rounded-full bg-[#C84326] transition-transform duration-200 ${
            mode === 'link' ? 'w-2 h-2 scale-75' : 'w-2.5 h-2.5 scale-100'
          }`}
        />
      </div>

      {/* Outer Architectural Ring / Editorial Pill */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9998] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`flex items-center justify-center rounded-full transition-all duration-300 ease-out ${
            isLabeled
              ? 'w-20 h-20 bg-[#C84326] text-[#F5F3ED] shadow-2xl scale-100'
              : mode === 'link'
              ? 'w-12 h-12 border border-[#C84326]/70 bg-[#C84326]/10 scale-100'
              : 'w-9 h-9 border border-[#171917]/35 bg-transparent mix-blend-difference'
          }`}
        >
          {isLabeled && (
            <span className="font-mono-tech text-[10px] font-medium tracking-[0.2em]">
              {labelText}
            </span>
          )}
        </div>
      </div>
    </>
  );
};
