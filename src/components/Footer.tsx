import React from 'react';
import { ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { BrandMark } from './BrandMark';
import { MagneticButton } from './MagneticButton';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#171917] text-[#F5F3ED] border-t border-[#F5F3ED]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#F5F3ED]/12">
          <div className="md:col-span-6 space-y-5">
            <BrandMark variant="light" showFullTitle />
            <p className="text-sm text-[#C7C5BC] max-w-md leading-relaxed">
              {COMPANY_INFO.tagline} — Full-service architectural design, interior architecture,
              and turnkey construction firm.
            </p>
            {/* Official PDF Logo seal */}
            <div className="inline-block bg-[#F5F3ED] px-4 py-2.5 border border-[#F5F3ED]/20">
              <BrandMark variant="official-badge" />
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#C84326]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C7C5BC]">
              {[
                ['Home', '#home'],
                ['About Us', '#about'],
                ['Services', '#services'],
                ['Projects', '#projects'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="hover:text-[#F5F3ED] transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4 flex flex-col justify-between items-start md:items-end">
            <div className="space-y-3 md:text-right">
              <h3 className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#C84326]">
                Disciplines
              </h3>
              <ul className="space-y-2 text-sm text-[#C7C5BC]">
                <li>01 — Architecture</li>
                <li>02 — Interior Design</li>
                <li>03 — Construction</li>
              </ul>
            </div>

            <MagneticButton
              href="#home"
              ariaLabel="Back to top"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-[#F5F3ED]/20 hover:border-[#C84326] hover:bg-[#C84326] font-mono-tech text-[10px] tracking-[0.2em] uppercase transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#C7C5BC]/75">
          <span>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}
          </span>
          <span>Design &amp; Build Architectural Portfolio</span>
        </div>
      </div>
    </footer>
  );
};
