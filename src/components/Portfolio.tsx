import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  X,
  Layers,
} from 'lucide-react';
import {
  PROJECTS_DATA,
  type ProjectItem,
  type SectorCategory,
  type ServiceDiscipline,
} from '../data/projects';

export type PortfolioFilter = 'All' | ServiceDiscipline | SectorCategory;

const FILTER_OPTIONS: { label: string; value: PortfolioFilter }[] = [
  { label: 'All Works', value: 'All' },
  { label: 'Architecture', value: 'Architecture' },
  { label: 'Interior Design', value: 'Interior Design' },
  { label: 'Construction', value: 'Construction' },
  { label: 'Commercial', value: 'Commercial' },
  { label: 'Residential', value: 'Residential' },
  { label: 'Institutional & Civic', value: 'Institutional & Civic' },
];

interface ProjectCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpen }) => {
  const cardRef = useRef<HTMLButtonElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const prefersReduced = useReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const card = cardRef.current;
    const img = imgRef.current;
    if (!card || !img) return;

    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    // Subtle 3D tilt on card + counter mouse-follow pan on image
    card.style.transform = `perspective(1100px) rotateX(${ny * -3.5}deg) rotateY(${nx * 4}deg)`;
    img.style.transform = `scale(1.08) translate3d(${nx * -14}px, ${ny * -14}px, 0)`;
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)';
    }
    if (imgRef.current) {
      imgRef.current.style.transform = 'scale(1) translate3d(0px, 0px, 0)';
    }
  };

  const spanClasses =
    project.layout === 'feature-wide'
      ? 'md:col-span-2 lg:col-span-7'
      : project.layout === 'feature-tall'
      ? 'md:col-span-1 lg:col-span-5 lg:row-span-2'
      : project.layout === 'square'
      ? 'md:col-span-1 lg:col-span-5'
      : 'md:col-span-1 lg:col-span-6';

  const aspectClasses =
    project.layout === 'feature-tall'
      ? 'aspect-[4/5] lg:h-full lg:min-h-[540px]'
      : project.layout === 'feature-wide'
      ? 'aspect-[16/10] lg:aspect-[16/9]'
      : 'aspect-[4/3]';

  return (
    <motion.div
      layout={!prefersReduced}
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={spanClasses}
    >
      <button
        ref={cardRef}
        type="button"
        onClick={() => onOpen(project)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        data-cursor="view"
        style={{ transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        className={`group relative w-full h-full text-left overflow-hidden bg-[#1D251E] border border-[#171917]/15 flex flex-col justify-end ${aspectClasses}`}
      >
        <img
          ref={imgRef}
          src={project.coverImage}
          alt={`${project.title} — ${project.subtitle}`}
          loading="lazy"
          decoding="async"
          style={{ transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
        />

        {/* Editorial Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#171917]/95 via-[#171917]/35 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

        {/* Top Architectural Metadata Pills */}
        <div className="absolute top-4 inset-x-4 sm:top-5 sm:inset-x-5 flex items-center justify-between gap-2 z-10">
          <span className="px-2.5 py-1 bg-[#171917]/75 backdrop-blur-md border border-[#F5F3ED]/15 font-mono-tech text-[10px] tracking-[0.2em] text-[#F5F3ED]">
            {project.index} / {project.sector.toUpperCase()}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#171917]/75 backdrop-blur-md border border-[#F5F3ED]/15 font-mono-tech text-[10px] tracking-[0.15em] text-[#C7C5BC]">
            <Layers className="w-3 h-3 text-[#C84326]" aria-hidden="true" />
            <span>{project.gallery.length}</span>
          </span>
        </div>

        {/* Bottom Editorial Title Block */}
        <div className="relative z-10 p-5 sm:p-7 flex items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#C84326] mb-1.5">
              <MapPin className="w-3 h-3" aria-hidden="true" />
              <span>{project.location}</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl text-[#F5F3ED] leading-tight group-hover:text-white transition-colors">
              {project.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#C7C5BC] line-clamp-1">
              {project.subtitle}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="w-10 h-10 shrink-0 rounded-full border border-[#F5F3ED]/30 bg-[#171917]/60 text-[#F5F3ED] flex items-center justify-center group-hover:bg-[#C84326] group-hover:border-[#C84326] transition-all duration-300"
          >
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </button>
    </motion.div>
  );
};

interface PortfolioProps {
  activeFilter: PortfolioFilter;
  onFilterChange: (filter: PortfolioFilter) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ activeFilter, onFilterChange }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const detailDialogRef = useRef<HTMLDialogElement>(null);
  const lightboxDialogRef = useRef<HTMLDialogElement>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter(
      (p) =>
        p.disciplines.includes(activeFilter as ServiceDiscipline) ||
        p.sector === activeFilter
    );
  }, [activeFilter]);

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setActiveImageIdx(0);
    setLightboxOpen(false);
    const dlg = detailDialogRef.current;
    if (dlg && !dlg.open) {
      dlg.showModal();
    }
  };

  const closeProjectModal = () => {
    const dlg = detailDialogRef.current;
    if (dlg && dlg.open) {
      dlg.close();
    }
    setSelectedProject(null);
  };

  const openLightbox = (index: number) => {
    setActiveImageIdx(index);
    setLightboxOpen(true);
    const lb = lightboxDialogRef.current;
    if (lb && !lb.open) {
      lb.showModal();
    }
  };

  const closeLightbox = () => {
    const lb = lightboxDialogRef.current;
    if (lb && lb.open) {
      lb.close();
    }
    setLightboxOpen(false);
  };

  // Safari fallback for closedby="any" on native <dialog> elements per modern-web-guidance
  useEffect(() => {
    const dialogs = [detailDialogRef.current, lightboxDialogRef.current].filter(
      (d): d is HTMLDialogElement => Boolean(d)
    );
    if (!dialogs.length || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent, dialog: HTMLDialogElement) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const cleanups = dialogs.map((dialog) => {
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e, dialog);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  // Sync dialog close events (Esc key / light dismiss)
  useEffect(() => {
    const detailDlg = detailDialogRef.current;
    const lbDlg = lightboxDialogRef.current;
    const onDetailClose = () => setSelectedProject(null);
    const onLbClose = () => setLightboxOpen(false);

    detailDlg?.addEventListener('close', onDetailClose);
    lbDlg?.addEventListener('close', onLbClose);
    return () => {
      detailDlg?.removeEventListener('close', onDetailClose);
      lbDlg?.removeEventListener('close', onLbClose);
    };
  }, []);

  // Keyboard ArrowLeft / ArrowRight navigation inside modal & lightbox
  useEffect(() => {
    if (!selectedProject) return;
    const total = selectedProject.gallery.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveImageIdx((prev) => (prev + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        setActiveImageIdx((prev) => (prev - 1 + total) % total);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, lightboxOpen]);

  const currentSlide = selectedProject?.gallery[activeImageIdx] ?? selectedProject?.gallery[0];

  return (
    <section
      id="projects"
      className="relative bg-[#F5F3ED] text-[#171917] bg-arch-grid-light py-24 md:py-36 border-b border-[#171917]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Portfolio Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#C84326]">
                03 / Selected Portfolio
              </span>
              <span className="h-[1px] w-12 bg-[#171917]/25" aria-hidden="true" />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-[-0.02em]">
              Our Work Across
              <br />
              <span className="italic font-normal text-[#263027]">Typologies &amp; Scale.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end justify-end gap-3">
            <p className="text-sm sm:text-base text-[#525752] lg:text-right max-w-md">
              Curated directly from the official STAREDGE architectural archive — spanning commercial
              high-rises, private farmhouses, civic landmarks, and bespoke interiors.
            </p>
            <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#263027]">
              Showing {filteredProjects.length} of {PROJECTS_DATA.length} Portfolio Works
            </span>
          </div>
        </div>

        {/* Category Filtering Bar */}
        <div
          role="toolbar"
          aria-label="Filter projects by discipline or sector"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-10 border-b border-[#171917]/12"
        >
          {FILTER_OPTIONS.map((opt) => {
            const isActive = activeFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onFilterChange(opt.value)}
                aria-pressed={isActive}
                className={`relative shrink-0 px-4 py-2.5 font-mono-tech text-[11px] tracking-[0.18em] uppercase transition-colors duration-300 border ${
                  isActive
                    ? 'border-[#171917] bg-[#171917] text-[#F5F3ED]'
                    : 'border-[#171917]/15 bg-transparent text-[#525752] hover:border-[#171917]/50 hover:text-[#171917]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Architectural Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-7">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={openProjectModal}
            />
          ))}
        </div>
      </div>

      {/* Project Detail Modal (<dialog> with native top-layer & closedby="any") */}
      <dialog
        ref={detailDialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="project-modal-title"
        className="w-[95vw] max-w-6xl bg-[#F5F3ED] text-[#171917] border border-[#171917]/20 shadow-2xl overflow-hidden"
      >
        {selectedProject && currentSlide && (
          <div className="max-h-[90dvh] overflow-y-auto flex flex-col lg:grid lg:grid-cols-12">
            {/* Left: Interactive Gallery Stage */}
            <div className="lg:col-span-7 bg-[#171917] text-[#F5F3ED] flex flex-col justify-between">
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#1D251E]">
                <img
                  src={currentSlide.src}
                  alt={currentSlide.caption}
                  className="w-full h-full object-cover"
                />

                {/* Fullscreen Lightbox Trigger */}
                <button
                  type="button"
                  onClick={() => openLightbox(activeImageIdx)}
                  aria-label="Open full-screen image gallery"
                  className="absolute top-4 right-4 inline-flex items-center gap-2 px-3 py-2 bg-[#171917]/80 hover:bg-[#C84326] text-[#F5F3ED] font-mono-tech text-[10px] tracking-[0.18em] uppercase border border-[#F5F3ED]/20 transition-colors"
                >
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Full Screen</span>
                </button>

                {/* Prev / Next Gallery Arrows */}
                {selectedProject.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx(
                          (prev) =>
                            (prev - 1 + selectedProject.gallery.length) %
                            selectedProject.gallery.length
                        )
                      }
                      aria-label="Previous project image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#171917]/75 hover:bg-[#C84326] text-[#F5F3ED] flex items-center justify-center border border-[#F5F3ED]/20 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx(
                          (prev) => (prev + 1) % selectedProject.gallery.length
                        )
                      }
                      aria-label="Next project image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#171917]/75 hover:bg-[#C84326] text-[#F5F3ED] flex items-center justify-center border border-[#F5F3ED]/20 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption + Thumbnail Strip */}
              <div className="p-4 sm:p-5 border-t border-[#F5F3ED]/10 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs text-[#C7C5BC]">{currentSlide.caption}</p>
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C84326] shrink-0">
                    {String(activeImageIdx + 1).padStart(2, '0')} /{' '}
                    {String(selectedProject.gallery.length).padStart(2, '0')}
                  </span>
                </div>

                {selectedProject.gallery.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
                    {selectedProject.gallery.map((img, idx) => (
                      <button
                        key={img.src + idx}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        aria-label={`View gallery image ${idx + 1}`}
                        aria-pressed={activeImageIdx === idx}
                        className={`shrink-0 w-16 h-12 overflow-hidden border-2 transition-all ${
                          activeImageIdx === idx
                            ? 'border-[#C84326] opacity-100'
                            : 'border-transparent opacity-50 hover:opacity-85'
                        }`}
                      >
                        <img
                          src={img.src}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Architectural Specification & Info */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#F5F3ED]">
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-[#171917]/12 pb-5 mb-6">
                  <div>
                    <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#C84326]">
                      Project {selectedProject.index} · {selectedProject.pdfPages}
                    </span>
                    <h2
                      id="project-modal-title"
                      className="font-display text-3xl sm:text-4xl text-[#171917] mt-1 leading-tight"
                    >
                      {selectedProject.title}
                    </h2>
                    <p className="text-sm text-[#525752] mt-1">{selectedProject.subtitle}</p>
                  </div>

                  <button
                    type="button"
                    onClick={closeProjectModal}
                    autoFocus
                    aria-label="Close project details"
                    className="w-10 h-10 shrink-0 border border-[#171917]/20 hover:border-[#C84326] hover:bg-[#C84326] hover:text-[#F5F3ED] flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-[#171917]/12">
                  <div>
                    <span className="block font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#525752]">
                      Location / Context
                    </span>
                    <span className="text-sm font-medium text-[#171917] mt-1 block">
                      {selectedProject.location}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#525752]">
                      Sector
                    </span>
                    <span className="text-sm font-medium text-[#171917] mt-1 block">
                      {selectedProject.sector}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <h3 className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#525752]">
                    Architectural Overview
                  </h3>
                  <p className="text-sm sm:text-base text-[#171917]/85 leading-relaxed">
                    {selectedProject.summary}
                  </p>
                </div>

                <div className="space-y-3 mb-8">
                  <h3 className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#525752]">
                    Scope &amp; Deliverables
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.scope.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 border border-[#171917]/15 bg-[#ECE9E0]/70 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#171917]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#171917]/12 flex items-center justify-between gap-4">
                <a
                  href="#contact"
                  onClick={() => closeProjectModal()}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#263027] hover:bg-[#C84326] text-[#F5F3ED] font-mono-tech text-[11px] tracking-[0.18em] uppercase transition-colors"
                >
                  <span>Inquire Similar Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => openLightbox(activeImageIdx)}
                  className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#525752] hover:text-[#C84326] underline underline-offset-4"
                >
                  Expand Plates
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>

      {/* Full-Screen Image Gallery Lightbox (<dialog>) */}
      <dialog
        ref={lightboxDialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-label="Full-Screen Architectural Gallery"
        className="w-screen h-dvh bg-[#171917]/98 text-[#F5F3ED] overflow-hidden"
      >
        {selectedProject && currentSlide && (
          <div className="w-full h-full flex flex-col justify-between p-4 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#C84326]">
                  {selectedProject.title}
                </span>
                <p className="text-xs sm:text-sm text-[#C7C5BC] mt-0.5">{currentSlide.caption}</p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                autoFocus
                aria-label="Close full-screen gallery"
                className="w-11 h-11 border border-[#F5F3ED]/25 hover:border-[#C84326] hover:bg-[#C84326] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex-1 my-4 flex items-center justify-center min-h-0">
              <img
                src={currentSlide.src}
                alt={currentSlide.caption}
                className="max-w-full max-h-full object-contain select-none"
              />

              {selectedProject.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIdx(
                        (prev) =>
                          (prev - 1 + selectedProject.gallery.length) %
                          selectedProject.gallery.length
                      )
                    }
                    aria-label="Previous full-screen image"
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#171917]/80 hover:bg-[#C84326] border border-[#F5F3ED]/20 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIdx(
                        (prev) => (prev + 1) % selectedProject.gallery.length
                      )
                    }
                    aria-label="Next full-screen image"
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#171917]/80 hover:bg-[#C84326] border border-[#F5F3ED]/20 flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#C7C5BC]">
              <span>Use Arrow Keys or Esc to Navigate</span>
              <span>
                Plate {activeImageIdx + 1} / {selectedProject.gallery.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
