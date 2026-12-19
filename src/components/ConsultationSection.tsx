import {FormEvent, useEffect, useState} from 'react';
import {CheckCircle2, ExternalLink, MapPin, MessageCircle, Phone} from 'lucide-react';
import {CALCULATOR_SCALES, STUDIO_INFO} from '../data/studioData';
import {ResilientImage} from './ResilientImage';

interface ConsultationSectionProps {
  prefilledPlot?: string;
  prefilledService?: string;
  prefilledNote?: string;
}

const BOOKING_SERVICES = [
  'Kitchens',
  'Wardrobes',
  'Ceilings',
  'Architecture & Drawings',
  'Complete Turnkey',
] as const;

type VisitMode = 'In-Studio Visit (B-17)' | 'On-Site Plot Walkthrough' | 'Phone / WhatsApp Call';

const VISIT_MODES: VisitMode[] = [
  'In-Studio Visit (B-17)',
  'On-Site Plot Walkthrough',
  'Phone / WhatsApp Call',
];

export function ConsultationSection({
  prefilledPlot,
  prefilledService,
  prefilledNote,
}: ConsultationSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [plotSize, setPlotSize] = useState<string>(prefilledPlot || '10 Marla');
  const [serviceType, setServiceType] = useState<string>(prefilledService || 'Kitchens');
  const [visitMode, setVisitMode] = useState<VisitMode>('In-Studio Visit (B-17)');
  const [notes, setNotes] = useState(prefilledNote || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    phone: string;
    plotSize: string;
    serviceType: string;
    visitMode: VisitMode;
    notes: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledPlot) setPlotSize(prefilledPlot);
  }, [prefilledPlot]);

  useEffect(() => {
    if (prefilledService) setServiceType(prefilledService);
  }, [prefilledService]);

  useEffect(() => {
    if (prefilledNote) setNotes(prefilledNote);
  }, [prefilledNote]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = phone.replace(/[\s()-]/g, '');
    if (cleanPhone.length < 10 || !/^[+]?\d{10,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid phone or WhatsApp number (e.g. 0344 9164698).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please check the email format or leave it blank.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmittedRecord({
      name: name.trim(),
      phone: phone.trim(),
      plotSize,
      serviceType,
      visitMode,
      notes: notes.trim(),
    });
  };

  const buildWhatsappMessageUrl = () => {
    if (!submittedRecord) return STUDIO_INFO.whatsappHref;
    const messageLines = [
      `Assalam-o-Alaikum BK Design Studio, I'd like to book an interior consultation / site visit.`,
      `Name: ${submittedRecord.name}`,
      `Phone: ${submittedRecord.phone}`,
      `Plot / Scale: ${submittedRecord.plotSize}`,
      `Service: ${submittedRecord.serviceType}`,
      `Format: ${submittedRecord.visitMode}`,
      submittedRecord.notes ? `Details: ${submittedRecord.notes}` : '',
    ].filter(Boolean);
    return `${STUDIO_INFO.whatsappHref}?text=${encodeURIComponent(messageLines.join('\n'))}`;
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-[#E3ECF5] border-t border-[#C7D6E6]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Visit Our Atelier Card */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16429E]">
                Visit Our Material Library
              </p>
              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#081B36] text-balance">
                {STUDIO_INFO.addressLine1}, {STUDIO_INFO.addressLine2}
              </h2>
              <p className="mt-3 text-sm sm:text-base font-medium text-[#2A4261] leading-relaxed">
                Explore real linen fabrics, silk PU finishes, Calacatta slabs, zellige tiles, and soft-close hardware together over tea at our B-17 studio.
              </p>
            </div>

            <div className="bg-[#F6FAFE] rounded-2xl border border-[#B9CCE0] shadow-[0_14px_38px_-16px_rgba(8,27,54,0.14)] overflow-hidden">
              <div className="aspect-16/9 w-full overflow-hidden border-b border-[#D3E0EE] bg-[#DCE8F5]">
                <ResilientImage
                  src={STUDIO_INFO.studioWorkspaceImage}
                  alt="BK Design Studio curated interior design material palette of slate linen, marble, oak and brass"
                  title="BK Design Studio Material Table"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#16429E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-extrabold text-[#081B36]">BK Design Studio</p>
                    <p className="mt-0.5 text-sm font-medium text-[#2A4261]">
                      {STUDIO_INFO.addressLine1} · {STUDIO_INFO.addressLine2}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#4B6382]">{STUDIO_INFO.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-[#D3E0EE]">
                  <Phone className="w-5 h-5 text-[#16429E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#4B6382]">
                      Direct Studio Line &amp; WhatsApp
                    </p>
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="mt-0.5 block text-base font-extrabold font-mono tabular-nums text-[#081B36] hover:text-[#16429E] transition-colors"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a
                    href={STUDIO_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-[#16429E] rounded-xl hover:bg-[#081B36] transition-colors whitespace-nowrap shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp to Book Visit</span>
                  </a>
                  <a
                    href={STUDIO_INFO.googleMapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#081B36] bg-[#E3ECF5] border border-[#B0C6DD] rounded-xl hover:border-[#16429E] transition-colors whitespace-nowrap"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Studio & Site Visit Booking Form */}
          <div className="lg:col-span-7 bg-[#F6FAFE] rounded-2xl border border-[#B9CCE0] shadow-[0_14px_38px_-16px_rgba(8,27,54,0.14)] p-6 sm:p-8 lg:p-10">
            {submittedRecord ? (
              <div className="py-4 space-y-6">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-[#16429E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-3xl font-bold text-[#081B36]">
                      Consultation brief prepared
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#2A4261] leading-relaxed">
                      Thank you, <span className="font-bold text-[#081B36]">{submittedRecord.name}</span>. Your summary for a{' '}
                      <span className="font-bold text-[#081B36]">{submittedRecord.plotSize}</span> ({submittedRecord.serviceType}) is ready. Send it to our WhatsApp to lock in your {submittedRecord.visitMode.toLowerCase()}.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#E3ECF5] border border-[#B9CCE0] p-5 text-sm space-y-2">
                  <div className="flex justify-between gap-4">
                    <span className="font-medium text-[#4B6382]">Contact</span>
                    <span className="font-mono font-bold tabular-nums text-[#081B36]">{submittedRecord.phone}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="font-medium text-[#4B6382]">Property Scale</span>
                    <span className="font-bold text-[#081B36]">{submittedRecord.plotSize}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="font-medium text-[#4B6382]">Service</span>
                    <span className="font-bold text-[#081B36] text-right">{submittedRecord.serviceType}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="font-medium text-[#4B6382]">Meeting Mode</span>
                    <span className="font-bold text-[#081B36] text-right">{submittedRecord.visitMode}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsappMessageUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#16429E] rounded-xl hover:bg-[#081B36] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Brief via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-4 py-3 text-sm font-bold text-[#4B6382] hover:text-[#081B36] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#081B36]">
                    Book Your Free Site Visit or Material Walkthrough
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#2A4261]">
                    Same-day callback · Complimentary site measurement across Islamabad &amp; Rawalpindi within 24 hours.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="client-name" className="block text-xs font-bold uppercase tracking-wider text-[#081B36] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({...prev, name: ''}));
                      }}
                      placeholder="e.g. Bilal Ahmed"
                      className="w-full px-3.5 py-2.5 text-sm font-medium bg-[#EDF3FA] border border-[#B0C6DD] rounded-xl text-[#081B36] placeholder:text-[#6B85A3] focus:outline-none focus:border-[#16429E]"
                    />
                    {errors.name && <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="client-phone" className="block text-xs font-bold uppercase tracking-wider text-[#081B36] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({...prev, phone: ''}));
                      }}
                      placeholder="e.g. 0344 9164698"
                      className="w-full px-3.5 py-2.5 text-sm font-medium bg-[#EDF3FA] border border-[#B0C6DD] rounded-xl text-[#081B36] placeholder:text-[#6B85A3] focus:outline-none focus:border-[#16429E]"
                    />
                    {errors.phone && <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="plot-size" className="block text-xs font-bold uppercase tracking-wider text-[#081B36] mb-1.5">
                      Property Scale
                    </label>
                    <select
                      id="plot-size"
                      value={plotSize}
                      onChange={(e) => setPlotSize(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-semibold bg-[#EDF3FA] border border-[#B0C6DD] rounded-xl text-[#081B36] focus:outline-none focus:border-[#16429E]"
                    >
                      {CALCULATOR_SCALES.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="service-needed" className="block text-xs font-bold uppercase tracking-wider text-[#081B36] mb-1.5">
                      Service Required
                    </label>
                    <select
                      id="service-needed"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-semibold bg-[#EDF3FA] border border-[#B0C6DD] rounded-xl text-[#081B36] focus:outline-none focus:border-[#16429E]"
                    >
                      {BOOKING_SERVICES.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#081B36] mb-2">
                    Preferred Meeting Mode
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {VISIT_MODES.map((mode) => {
                      const active = visitMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setVisitMode(mode)}
                          className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16429E] ${
                            active
                              ? 'bg-[#081B36] text-[#F6FAFE] shadow-xs'
                              : 'bg-[#EDF3FA] text-[#1A3150] border border-[#B0C6DD] hover:border-[#16429E]'
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="client-email" className="block text-xs font-bold uppercase tracking-wider text-[#081B36] mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    id="client-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({...prev, email: ''}));
                    }}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 text-sm font-medium bg-[#EDF3FA] border border-[#B0C6DD] rounded-xl text-[#081B36] placeholder:text-[#6B85A3] focus:outline-none focus:border-[#16429E]"
                  />
                  {errors.email && <p className="mt-1 text-xs font-semibold text-[#B91C1C]">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="project-notes" className="block text-xs font-bold uppercase tracking-wider text-[#081B36] mb-1.5">
                    Project Notes (Optional)
                  </label>
                  <textarea
                    id="project-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Looking for calm slate & oak living room + powder-blue kitchen in Multi Gardens B-17..."
                    className="w-full px-3.5 py-2.5 text-sm font-medium bg-[#EDF3FA] border border-[#B0C6DD] rounded-xl text-[#081B36] placeholder:text-[#6B85A3] focus:outline-none focus:border-[#16429E]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3.5 text-sm font-bold text-white bg-[#081B36] border border-[#B89242]/55 rounded-xl hover:bg-[#16429E] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16429E]"
                  >
                    Confirm Free Visit Request
                  </button>
                  <span className="text-xs font-semibold text-[#4B6382]">
                    Direct principal architect response · No spam
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
