import React, { useRef, useState } from 'react';
import { ArrowUpRight, AlertCircle, CheckCircle2, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { MagneticButton } from './MagneticButton';

const PROJECT_TYPES = [
  'Residential Architecture & Construction',
  'Commercial / High-Rise Development',
  'Corporate & Bank Interior Design',
  'Residential Interior Design',
  'Institutional / Civic / Mosque',
  'Turnkey Design & Build Consultation',
];

export const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});

  const syncControlValidity = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    const valid = el.validity.valid;
    el.setAttribute('aria-invalid', valid ? 'false' : 'true');
    setFieldErrors((prev) => ({ ...prev, [el.name]: !valid }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const controls = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
        'input, select, textarea'
      )
    );

    let firstInvalid: HTMLElement | null = null;
    const nextErrors: Record<string, boolean> = {};

    for (const control of controls) {
      const valid = control.validity.valid;
      control.setAttribute('aria-invalid', valid ? 'false' : 'true');
      if (!valid) {
        control.classList.add('user-invalid-fallback');
        nextErrors[control.name] = true;
        if (!firstInvalid) firstInvalid = control;
      } else {
        control.classList.remove('user-invalid-fallback');
        nextErrors[control.name] = false;
      }
    }

    setFieldErrors(nextErrors);

    if (firstInvalid) {
      firstInvalid.focus();
      setAnnouncement('Please complete all required inquiry fields before submitting.');
      return;
    }

    setSubmitted(true);
    setAnnouncement(
      'Your architectural inquiry has been prepared. Please connect a live backend endpoint or email handler for delivery.'
    );
  };

  const resetForm = () => {
    formRef.current?.reset();
    setFieldErrors({});
    setSubmitted(false);
    setAnnouncement('');
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F5F3ED] text-[#171917] bg-arch-grid-light py-24 md:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left Column: Editorial Heading & Editable Verified Placeholders */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#C84326]">
                  04 / Initiate A Commission
                </span>
                <span className="h-[1px] w-12 bg-[#171917]/25" aria-hidden="true" />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-[-0.02em]">
                Let’s Shape Your
                <br />
                <span className="italic font-normal text-[#263027]">Next Space.</span>
              </h2>
              <p className="mt-6 text-base sm:text-lg text-[#525752] leading-relaxed max-w-md">
                Discuss architectural commissions, interior transformations, or turnkey Design &amp;
                Build construction with the STAREDGE team.
              </p>
            </div>

            {/* Studio Contact Placeholders Box */}
            <div className="border border-[#171917]/15 bg-[#ECE9E0]/65 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-2 border-b border-[#171917]/12 pb-4">
                <span className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#171917]">
                  {COMPANY_INFO.contactPlaceholders.studioLabel}
                </span>
                <span className="px-2 py-0.5 bg-[#263027] text-[#F5F3ED] font-mono-tech text-[9px] tracking-[0.16em] uppercase">
                  Editable
                </span>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#C84326] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#525752]">
                      Office Address
                    </span>
                    <span className="text-[#171917] font-medium">
                      {COMPANY_INFO.contactPlaceholders.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#C84326] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#525752]">
                      Telephone
                    </span>
                    <span className="text-[#171917] font-medium">
                      {COMPANY_INFO.contactPlaceholders.phone}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#C84326] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#525752]">
                      Studio Email
                    </span>
                    <span className="text-[#171917] font-medium">
                      {COMPANY_INFO.contactPlaceholders.email}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#C84326] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#525752]">
                      Studio Hours
                    </span>
                    <span className="text-[#171917] font-medium">
                      {COMPANY_INFO.contactPlaceholders.hours}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#525752] border-t border-[#171917]/10 pt-4 leading-relaxed">
                {COMPANY_INFO.contactPlaceholders.isPlaceholderNotice}
              </p>
            </div>
          </div>

          {/* Right Column: Accessible Studio Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#171917]/15 bg-white/70 backdrop-blur-sm p-6 sm:p-10 md:p-12 shadow-sm">
              {/* Screen-reader live region */}
              <div aria-live="polite" className="visually-hidden">
                {announcement}
              </div>

              {submitted ? (
                <div className="py-12 space-y-6">
                  <div className="w-12 h-12 rounded-full bg-[#263027] text-[#F5F3ED] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-3xl text-[#171917]">
                    Inquiry Recorded
                  </h3>
                  <p className="text-[#525752] text-base leading-relaxed max-w-lg">
                    Thank you for reaching out to{' '}
                    <strong className="text-[#171917] font-medium">
                      {COMPANY_INFO.legalName}
                    </strong>
                    . Your project brief has been validated in the frontend studio form. Connect
                    your preferred mail/CRM endpoint to dispatch inquiries live.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center gap-2 px-6 py-3 border border-[#171917] text-[#171917] hover:bg-[#171917] hover:text-[#F5F3ED] font-mono-tech text-xs tracking-[0.18em] uppercase transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  noValidate
                  aria-labelledby="contact-form-heading"
                  className="space-y-7"
                >
                  <div className="border-b border-[#171917]/12 pb-4">
                    <h3
                      id="contact-form-heading"
                      className="font-display text-2xl sm:text-3xl text-[#171917]"
                    >
                      Project Consultation Form
                    </h3>
                    <p className="text-xs font-mono-tech tracking-[0.15em] uppercase text-[#525752] mt-1">
                      All fields marked with * are required
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-name"
                        className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#171917]"
                      >
                        Full Name <span aria-hidden="true" className="text-[#C84326]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        aria-invalid="false"
                        aria-describedby={fieldErrors.name ? 'name-error' : undefined}
                        onBlur={(e) => syncControlValidity(e.currentTarget)}
                        onInput={(e) => {
                          if (fieldErrors.name) syncControlValidity(e.currentTarget);
                        }}
                        placeholder="e.g. Tariq Mahmood"
                        className="studio-input w-full min-h-[48px] px-4 py-3 bg-[#F5F3ED]/60 border border-[#171917]/25 text-base text-[#171917] placeholder:text-[#525752]/60 transition-colors focus:border-[#263027] focus:bg-white"
                      />
                      <span
                        id="name-error"
                        className="field-error-msg items-center gap-1.5 text-xs text-[#B91C1C] mt-0.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Error: Please enter your full name.</span>
                      </span>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-email"
                        className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#171917]"
                      >
                        Email Address <span aria-hidden="true" className="text-[#C84326]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        aria-invalid="false"
                        aria-describedby={fieldErrors.email ? 'email-error' : 'email-hint'}
                        onBlur={(e) => syncControlValidity(e.currentTarget)}
                        onInput={(e) => {
                          if (fieldErrors.email) syncControlValidity(e.currentTarget);
                        }}
                        placeholder="name@company.com"
                        className="studio-input w-full min-h-[48px] px-4 py-3 bg-[#F5F3ED]/60 border border-[#171917]/25 text-base text-[#171917] placeholder:text-[#525752]/60 transition-colors focus:border-[#263027] focus:bg-white"
                      />
                      <span
                        id="email-error"
                        className="field-error-msg items-center gap-1.5 text-xs text-[#B91C1C] mt-0.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Error: Enter a valid email format (you@domain.com).</span>
                      </span>
                      <span id="email-hint" className="text-[11px] text-[#525752]">
                        Format: you@example.com
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#171917]"
                      >
                        Phone Number <span aria-hidden="true" className="text-[#C84326]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        aria-invalid="false"
                        aria-describedby={fieldErrors.phone ? 'phone-error' : undefined}
                        onBlur={(e) => syncControlValidity(e.currentTarget)}
                        onInput={(e) => {
                          if (fieldErrors.phone) syncControlValidity(e.currentTarget);
                        }}
                        placeholder="+92 300 0000000"
                        className="studio-input w-full min-h-[48px] px-4 py-3 bg-[#F5F3ED]/60 border border-[#171917]/25 text-base text-[#171917] placeholder:text-[#525752]/60 transition-colors focus:border-[#263027] focus:bg-white"
                      />
                      <span
                        id="phone-error"
                        className="field-error-msg items-center gap-1.5 text-xs text-[#B91C1C] mt-0.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Error: Please provide a contact phone number.</span>
                      </span>
                    </div>

                    {/* Project Type */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-project-type"
                        className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#171917]"
                      >
                        Project Type <span aria-hidden="true" className="text-[#C84326]">*</span>
                      </label>
                      <select
                        id="contact-project-type"
                        name="projectType"
                        required
                        defaultValue=""
                        aria-invalid="false"
                        aria-describedby={fieldErrors.projectType ? 'type-error' : undefined}
                        onChange={(e) => syncControlValidity(e.currentTarget)}
                        onBlur={(e) => syncControlValidity(e.currentTarget)}
                        className="studio-input w-full min-h-[48px] px-4 py-3 bg-[#F5F3ED]/60 border border-[#171917]/25 text-base text-[#171917] transition-colors focus:border-[#263027] focus:bg-white"
                      >
                        <option value="" disabled>
                          Select discipline or typology
                        </option>
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <span
                        id="type-error"
                        className="field-error-msg items-center gap-1.5 text-xs text-[#B91C1C] mt-0.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Error: Please select a project type.</span>
                      </span>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-message"
                      className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#171917]"
                    >
                      Project Brief &amp; Location{' '}
                      <span aria-hidden="true" className="text-[#C84326]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      minLength={10}
                      aria-invalid="false"
                      aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                      onBlur={(e) => syncControlValidity(e.currentTarget)}
                      onInput={(e) => {
                        if (fieldErrors.message) syncControlValidity(e.currentTarget);
                      }}
                      placeholder="Share your site location, approximate scope, and desired timeline..."
                      className="studio-input w-full px-4 py-3 bg-[#F5F3ED]/60 border border-[#171917]/25 text-base text-[#171917] placeholder:text-[#525752]/60 transition-colors focus:border-[#263027] focus:bg-white resize-y"
                    />
                    <span
                      id="message-error"
                      className="field-error-msg items-center gap-1.5 text-xs text-[#B91C1C] mt-0.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: Please enter at least 10 characters describing your project.</span>
                    </span>
                  </div>

                  {/* Submit */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <MagneticButton
                      type="submit"
                      cursorState="explore"
                      className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#263027] hover:bg-[#C84326] text-[#F5F3ED] font-mono-tech text-xs tracking-[0.2em] uppercase transition-colors duration-300 shadow-lg"
                    >
                      <span>Submit Inquiry</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </MagneticButton>

                    <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#525752]">
                      Design · Interior · Build
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
