import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES_DATA } from '../data/company';
import type { ServiceDiscipline } from '../data/projects';
import { MagneticButton } from './MagneticButton';

interface ServicesProps {
  onSelectServiceProjects: (discipline: ServiceDiscipline) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectServiceProjects }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeService = SERVICES_DATA[activeIndex];

  return (
    <section
      id="services"
      className="relative bg-[#263027] text-[#F5F3ED] bg-arch-grid-dark py-24 md:py-36 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 md:mb-20 border-b border-[#F5F3ED]/15 pb-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#C84326]">
                02 / Services We Offer
              </span>
              <span className="h-[1px] w-12 bg-[#F5F3ED]/25" aria-hidden="true" />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-[-0.02em]">
              Three Integrated
              <br />
              <span className="italic font-normal text-[#C7C5BC]">Disciplines.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[#C7C5BC] text-base md:text-lg leading-relaxed max-w-md lg:ml-auto">
              Every project moves seamlessly from conceptual geometry to material curation and
              disciplined site execution under one studio roof.
            </p>
          </div>
        </div>

        {/* Interactive Split Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Interactive Service Rows */}
          <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-[#F5F3ED]/15 border-t border-b border-[#F5F3ED]/15">
            {SERVICES_DATA.map((service, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group py-8 md:py-9 transition-colors duration-300 ${
                    isActive ? 'bg-[#1D251E]/60 px-5 sm:px-6 -mx-5 sm:-mx-6' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="w-full text-left flex items-start justify-between gap-4"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono-tech text-xs tracking-[0.22em] transition-colors ${
                          isActive ? 'text-[#C84326]' : 'text-[#C7C5BC]/70'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl md:text-4xl tracking-tight text-[#F5F3ED] group-hover:text-[#F5F3ED]">
                          {service.title}
                        </h3>
                        <p className="mt-1 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#C7C5BC]">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`mt-2 w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'border-[#C84326] bg-[#C84326] text-[#F5F3ED] rotate-45'
                          : 'border-[#F5F3ED]/25 text-[#F5F3ED]/70 group-hover:border-[#F5F3ED]'
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Expanded Service Details */}
                  <div
                    className={`grid transition-all duration-500 ease-out ${
                      isActive
                        ? 'grid-rows-[1fr] opacity-100 mt-5'
                        : 'grid-rows-[0fr] opacity-0 mt-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm sm:text-base text-[#F5F3ED]/85 leading-relaxed mb-5 max-w-xl">
                        {service.description}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#C7C5BC]"
                          >
                            <Check
                              className="w-3.5 h-3.5 text-[#C84326] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Mobile Inline Visual Preview */}
                      <div className="lg:hidden mb-5 overflow-hidden border border-[#F5F3ED]/15">
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="w-full aspect-[16/10] object-cover"
                        />
                      </div>

                      <MagneticButton
                        onClick={() => onSelectServiceProjects(service.projectFilter)}
                        cursorState="explore"
                        className="inline-flex items-center gap-3 px-5 py-3 border border-[#C84326] bg-[#C84326]/15 hover:bg-[#C84326] text-[#F5F3ED] font-mono-tech text-[11px] tracking-[0.18em] uppercase transition-colors duration-300"
                      >
                        <span>View {service.title} Projects</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Large Synchronized Architectural Visual Stage (Desktop) */}
          <div className="hidden lg:flex lg:col-span-6 flex-col justify-between">
            <div
              data-cursor="explore"
              onClick={() => onSelectServiceProjects(activeService.projectFilter)}
              className="relative h-full min-h-[540px] w-full overflow-hidden border border-[#F5F3ED]/15 bg-[#171917] group cursor-pointer"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-[#171917]/90 via-[#171917]/20 to-transparent" />

              <div className="absolute bottom-0 inset-x-0 p-8 flex items-end justify-between gap-6">
                <div>
                  <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#C84326]">
                    {activeService.number} — Discipline Focus
                  </span>
                  <h4 className="font-display text-3xl text-[#F5F3ED] mt-1">
                    {activeService.title}
                  </h4>
                  <p className="text-sm text-[#C7C5BC] mt-1">{activeService.subtitle}</p>
                </div>

                <span className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F5F3ED] text-[#171917] font-mono-tech text-[10px] tracking-[0.18em] uppercase shrink-0 group-hover:bg-[#C84326] group-hover:text-[#F5F3ED] transition-colors">
                  <span>View Projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
