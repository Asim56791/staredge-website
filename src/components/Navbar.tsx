import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { MagneticButton } from './MagneticButton';

const NAV_LINKS = [
  { label: 'Home', href: '#home', index: '01' },
  { label: 'About', href: '#about', index: '02' },
  { label: 'Services', href: '#services', index: '03' },
  { label: 'Projects', href: '#projects', index: '04' },
  { label: 'Contact', href: '#contact', index: '05' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMobileMenu = () => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      setMenuOpen(true);
    }
  };

  const closeMobileMenu = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => setMenuOpen(false);
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  const handleMobileNavClick = (href: string) => {
    closeMobileMenu();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#F5F3ED]/92 backdrop-blur-md border-b border-[#171917]/10 py-3.5 text-[#171917]'
            : 'bg-gradient-to-b from-[#171917]/70 via-[#171917]/30 to-transparent py-6 text-[#F5F3ED]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
          <a
            href="#home"
            aria-label="STAREDGE Home"
            className="focus-visible:outline-[#C84326] rounded-sm"
          >
            <BrandMark variant={scrolled ? 'dark' : 'light'} showFullTitle={false} />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`group relative font-mono-tech text-[11px] tracking-[0.2em] uppercase py-1 transition-colors duration-300 ${
                  scrolled
                    ? 'text-[#171917]/80 hover:text-[#C84326]'
                    : 'text-[#F5F3ED]/85 hover:text-[#F5F3ED]'
                }`}
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C84326] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <MagneticButton
                href="#contact"
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-[11px] font-mono-tech tracking-[0.18em] uppercase border transition-colors duration-300 ${
                  scrolled
                    ? 'border-[#171917] text-[#171917] hover:bg-[#171917] hover:text-[#F5F3ED]'
                    : 'border-[#F5F3ED]/40 text-[#F5F3ED] hover:border-[#C84326] hover:bg-[#C84326]'
                }`}
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={openMobileMenu}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-dialog"
              className={`md:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors ${
                scrolled
                  ? 'border-[#171917]/25 text-[#171917] hover:bg-[#171917] hover:text-[#F5F3ED]'
                  : 'border-[#F5F3ED]/30 text-[#F5F3ED] hover:bg-[#F5F3ED]/15'
              }`}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Accessible Mobile Menu using native top-layer <dialog> */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-dialog"
        aria-label="Mobile Navigation Menu"
        className="drawer-dialog bg-[#171917] text-[#F5F3ED]"
      >
        <div className="min-h-dvh w-full bg-[#171917] text-[#F5F3ED] bg-arch-grid-dark flex flex-col justify-between p-6 sm:p-10">
          <div className="flex items-center justify-between border-b border-[#F5F3ED]/15 pb-5">
            <BrandMark variant="light" showFullTitle />
            <button
              type="button"
              onClick={closeMobileMenu}
              autoFocus
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#F5F3ED]/25 text-[#F5F3ED] hover:border-[#C84326] hover:bg-[#C84326] transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Navigation" className="my-auto py-10">
            <ul className="space-y-4">
              {NAV_LINKS.map((item) => (
                <li key={item.href} className="border-b border-[#F5F3ED]/10 pb-4">
                  <button
                    type="button"
                    onClick={() => handleMobileNavClick(item.href)}
                    className="w-full flex items-baseline justify-between text-left group py-1"
                  >
                    <span className="font-display text-4xl sm:text-5xl tracking-tight text-[#F5F3ED] group-hover:text-[#C84326] transition-colors">
                      {item.label}
                    </span>
                    <span className="font-mono-tech text-xs tracking-[0.2em] text-[#C7C5BC]">
                      {item.index}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-[#F5F3ED]/15 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#C7C5BC]">
              Architecture · Interior Design · Construction
            </p>
            <button
              type="button"
              onClick={() => handleMobileNavClick('#contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C84326] text-[#F5F3ED] font-mono-tech text-xs tracking-[0.2em] uppercase"
            >
              <span>Consult Our Studio</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
};
