import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { COMPANY_INFO } from '../data/company';
import { BrandMark } from './BrandMark';

gsap.registerPlugin(ScrollTrigger);

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#F5F3ED] text-[#171917] bg-arch-grid-light py-24 md:py-36 border-b border-[#171917]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 md:mb-24">
          <div className="lg:col-span-7 about-reveal">
            <div className="flex items-center gap-3 mb-5">
              <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#C84326]">
                01 / About The Company
              </span>
              <span className="h-[1px] w-12 bg-[#171917]/25" aria-hidden="true" />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-[-0.02em] text-[#171917]">
              Thoughtful Design.
              <br />
              <span className="italic font-normal text-[#263027]">Master Craftsmanship.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end about-reveal">
            {/* Official PDF Logo seamlessly blended on Warm Ivory */}
            <div className="p-4 border border-[#171917]/12 bg-[#ECE9E0]/60">
              <BrandMark variant="official-badge" />
            </div>
          </div>
        </div>

        {/* Asymmetrical Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Architectural Imagery Composition */}
          <div className="lg:col-span-6 relative about-reveal">
            <div className="relative overflow-hidden border border-[#171917]/15 bg-[#263027]">
              <img
                src="/assets/portfolio/p30_01.jpg"
                alt="Travertine stone civic pavilion with coffered canopy and terraced planters designed by STAREDGE"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover scroll-image-scale"
              />
              <div className="px-5 py-3.5 bg-[#263027] text-[#F5F3ED] flex items-center justify-between gap-4">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#C7C5BC]">
                  Design &amp; Build Execution
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#C84326]">
                  Portfolio Archive
                </span>
              </div>
            </div>

            {/* Overlapping Secondary Detail Plate on Desktop */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:block sm:w-64 md:w-72 mt-6 lg:mt-0 lg:absolute lg:-bottom-12 lg:-right-8 border-4 border-[#F5F3ED] bg-[#171917] shadow-2xl overflow-hidden"
            >
              <img
                src="/assets/portfolio/p43_02.jpg"
                alt="Luxury bespoke bedroom suite interior crafted by STAREDGE"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover"
              />
            </motion.div>
          </div>

          {/* Right Column: Verified Company Narrative & Pillars */}
          <div className="lg:col-span-6 lg:pl-4 space-y-10 about-reveal">
            <div className="space-y-6">
              <p className="text-lg sm:text-xl leading-relaxed text-[#171917] font-normal">
                {COMPANY_INFO.aboutText}
              </p>
              <blockquote className="border-l-2 border-[#C84326] pl-5 py-1 text-[#525752] text-base sm:text-lg leading-relaxed italic font-serif-alt">
                “{COMPANY_INFO.workPhilosophy}”
              </blockquote>
            </div>

            {/* Verified Practice Pillars (No Invented Stats) */}
            <div className="border-t border-[#171917]/15 pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {COMPANY_INFO.pillars.map((pillar) => (
                <div key={pillar.index} className="space-y-2">
                  <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#C84326]">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-lg font-medium text-[#171917]">
                    {pillar.label}
                  </h3>
                  <p className="text-sm text-[#525752] leading-relaxed">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
