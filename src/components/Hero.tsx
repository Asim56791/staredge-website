import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { COMPANY_INFO } from '../data/company';

const HERO_PLATES = [
  {
    src: '/assets/portfolio/p24_01.jpg',
    caption: 'Corporate Office Architecture · Timber & Stone Facade',
    index: 'PLATE 01',
  },
  {
    src: '/assets/portfolio/p01_01.png',
    caption: 'Murree Alpine Cottages · Gabled Residential Enclave',
    index: 'PLATE 02',
  },
  {
    src: '/assets/portfolio/p41_02.jpg',
    caption: 'Modern Residential Interiors · Bespoke Salon & Dining',
    index: 'PLATE 03',
  },
];

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activePlate, setActivePlate] = useState(0);

  // Subtle mouse-responsive parallax on hero visual
  useEffect(() => {
    if (prefersReduced) return;
    const section = heroRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      bg.style.transform = `translate3d(${nx * -18}px, ${ny * -14}px, 0) scale(1.06)`;
    };

    const onPointerLeave = () => {
      bg.style.transform = 'translate3d(0px, 0px, 0) scale(1.04)';
    };

    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave);
    return () => {
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [prefersReduced]);

  const currentPlate = HERO_PLATES[activePlate];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#1D251E] text-[#F5F3ED] flex flex-col justify-between"
    >
      {/* Background Architectural Plate with mouse-parallax */}
      <div
        ref={bgRef}
        className="absolute inset-0 transition-transform duration-700 ease-out will-change-transform scale-[1.04]"
      >
        <img
          src={currentPlate.src}
          alt={currentPlate.caption}
          fetchPriority="high"
          className="w-full h-full object-cover object-center transition-opacity duration-700"
        />
        {/* Deep Forest & Charcoal editorial gradient scrim for crisp typographic legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#171917]/75 via-[#263027]/55 to-[#171917]/92" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#171917]/80 via-[#171917]/35 to-transparent" />
      </div>

      {/* Subtle architectural crosshair grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-45" aria-hidden="true" />

      {/* Top Spacer for fixed header */}
      <div className="relative z-10 h-24 md:h-28" />

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 my-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-9">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 mb-6 md:mb-8"
            >
              <span className="w-8 h-[1.5px] bg-[#C84326]" aria-hidden="true" />
              <span className="font-mono-tech text-[11px] tracking-[0.24em] uppercase text-[#F5F3ED]/90">
                {COMPANY_INFO.legalName}
              </span>
            </motion.div>

            {/* Massive Editorial Headline */}
            <h1 className="font-display font-medium tracking-[-0.025em] leading-[0.95] text-[clamp(2.85rem,7.2vw,6.8rem)] uppercase">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  WE SHAPE <em className="italic font-normal text-[#F5F3ED]/90">SPACES.</em>
                </motion.span>
              </span>
              <span className="block overflow-hidden mt-1 md:mt-2">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  WE BUILD{' '}
                  <span className="text-[#C84326] italic font-normal">FUTURES.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-base md:text-lg leading-relaxed text-[#F5F3ED]/85 font-light"
            >
              A unified Design &amp; Build architectural studio crafting residential sanctuaries,
              commercial landmarks, and bespoke interiors from first sketch to final brick.
            </motion.p>

            {/* Primary Magnetic CTA */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <MagneticButton
                href="#projects"
                cursorState="explore"
                className="group inline-flex items-center gap-4 px-7 py-4 bg-[#C84326] hover:bg-[#B0351A] text-[#F5F3ED] font-mono-tech text-xs tracking-[0.2em] uppercase transition-colors duration-300 shadow-xl"
              >
                <span>Explore Projects</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>

              <MagneticButton
                href="#about"
                className="inline-flex items-center gap-3 px-6 py-4 border border-[#F5F3ED]/30 hover:border-[#F5F3ED] text-[#F5F3ED] font-mono-tech text-xs tracking-[0.2em] uppercase transition-colors duration-300"
              >
                <span>Our Philosophy</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Architectural Plate Selector (Editorial Index) */}
          <div className="lg:col-span-3 flex flex-col items-start lg:items-end gap-4">
            <div className="border border-[#F5F3ED]/20 bg-[#171917]/65 backdrop-blur-md p-4 w-full sm:w-auto min-w-[250px]">
              <div className="flex items-center justify-between gap-4 border-b border-[#F5F3ED]/15 pb-2.5 mb-3">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C84326]">
                  {currentPlate.index}
                </span>
                <div className="flex items-center gap-1.5">
                  {HERO_PLATES.map((plate, idx) => (
                    <button
                      key={plate.index}
                      type="button"
                      onClick={() => setActivePlate(idx)}
                      aria-label={`View hero architectural plate ${idx + 1}: ${plate.caption}`}
                      aria-pressed={activePlate === idx}
                      className={`h-1.5 transition-all duration-300 ${
                        activePlate === idx
                          ? 'w-6 bg-[#C84326]'
                          : 'w-2.5 bg-[#F5F3ED]/35 hover:bg-[#F5F3ED]/70'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#F5F3ED]/85 leading-snug">{currentPlate.caption}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Metadata Strip + Scroll Indicator */}
      <div className="relative z-10 border-t border-[#F5F3ED]/15 bg-[#171917]/40 backdrop-blur-sm">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#C7C5BC]">
            <span>01 · Architecture</span>
            <span className="hidden sm:inline text-[#F5F3ED]/30">/</span>
            <span className="hidden sm:inline">02 · Interior Design</span>
            <span className="hidden md:inline text-[#F5F3ED]/30">/</span>
            <span className="hidden md:inline">03 · Construction</span>
          </div>

          <a
            href="#about"
            aria-label="Scroll down to About STAREDGE"
            className="inline-flex items-center gap-2.5 font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#F5F3ED]/85 hover:text-[#C84326] transition-colors"
          >
            <span>Scroll</span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
};
