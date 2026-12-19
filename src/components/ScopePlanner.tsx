import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, Check, MessageCircle, Phone} from 'lucide-react';
import {
  CALCULATOR_SCALES,
  CALCULATOR_SERVICES,
  CALCULATOR_TIERS,
  CalculatorScale,
  CalculatorService,
  CalculatorTier,
  calculateBoqEstimate,
  formatPkr,
  STUDIO_INFO,
} from '../data/studioData';

interface ScopePlannerProps {
  preselectedService?: CalculatorService;
  onBookSiteVisit: (summaryNote: string, scale: string, serviceLabel: string) => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ScopePlanner({preselectedService, onBookSiteVisit}: ScopePlannerProps) {
  const [service, setService] = useState<CalculatorService>(preselectedService || 'Kitchens');
  const [scale, setScale] = useState<CalculatorScale>('10 Marla');
  const [tier, setTier] = useState<CalculatorTier>('Luxury');
  const [unitCount, setUnitCount] = useState<number>(1);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const result = calculateBoqEstimate(service, scale, tier, unitCount);

  const materialsPct = Math.round((result.materialsCost / result.baseCost) * 100);
  const hardwarePct = Math.round((result.hardwareCost / result.baseCost) * 100);
  const laborPct = 100 - materialsPct - hardwarePct;

  const buildWhatsappEstimateUrl = () => {
    const lines = [
      `Assalam-o-Alaikum BK Design Studio! I calculated an interior estimate on your website:`,
      `Service: ${result.service}`,
      `Property Scale: ${result.scale}`,
      `Material Tier: ${result.tier}`,
      service === 'Kitchens' || service === 'Wardrobes' ? `Quantity: ${unitCount} unit(s)` : '',
      `Estimated Budget Range: ${formatPkr(result.minCost)} – ${formatPkr(result.maxCost)}`,
      `Please share material moodboard options & an itemized BOQ.`,
    ].filter(Boolean);
    return `${STUDIO_INFO.whatsappHref}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section id="estimator" className="scroll-mt-20 py-20 lg:py-24 bg-[#EEF4FA] border-t border-[#C7D6E6]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.5, ease: EASE_OUT}}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16429E]">
            Transparent BOQ &amp; Budget Planner
          </p>
          <h2 className="mt-2.5 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#081B36] text-balance">
            Plan your interior investment in{' '}
            <span className="italic font-bold text-[#16429E]">30 seconds</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-[#2A4261]">
            Calibrated to real Islamabad &amp; Rawalpindi Marla dimensions — covering finishes, European hardware, and on-site installation.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Interactive Configurator */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.5, ease: EASE_OUT}}
            className="lg:col-span-6 bg-[#F6FAFE] rounded-2xl border border-[#B9CCE0] shadow-[0_14px_38px_-16px_rgba(8,27,54,0.12)] p-6 sm:p-8 space-y-7"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#081B36]">
                  Interior Scope
                </span>
                <span className="text-xs font-semibold text-[#16429E]">{service}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {CALCULATOR_SERVICES.map((item) => {
                  const active = service === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileTap={{scale: 0.97}}
                      onClick={() => setService(item.id)}
                      className={`px-3.5 py-2.5 text-left rounded-xl border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16429E] ${
                        active
                          ? 'bg-[#081B36] text-[#F6FAFE] border-[#081B36] shadow-sm'
                          : 'bg-[#E3ECF5] text-[#081B36] border-[#B9CCE0] hover:border-[#16429E]'
                      }`}
                    >
                      <span className="block text-xs font-bold truncate">{item.label}</span>
                      <span
                        className={`block text-[11px] font-medium truncate ${
                          active ? 'text-[#C8D9EE]' : 'text-[#4B6382]'
                        }`}
                      >
                        {item.hint}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#081B36]">
                  Property Size
                </span>
                <span className="text-xs font-semibold text-[#16429E]">{scale}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {CALCULATOR_SCALES.map((item) => {
                  const active = scale === item;
                  return (
                    <motion.button
                      key={item}
                      type="button"
                      whileTap={{scale: 0.97}}
                      onClick={() => setScale(item)}
                      className={`px-4 py-2 text-xs font-bold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16429E] ${
                        active
                          ? 'bg-[#16429E] text-white border-[#16429E] shadow-sm'
                          : 'bg-[#E3ECF5] text-[#081B36] border-[#B9CCE0] hover:border-[#16429E]'
                      }`}
                    >
                      {item}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#081B36]">
                  Finish &amp; Hardware Grade
                </span>
                <span className="text-xs font-semibold text-[#16429E]">{tier}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {CALCULATOR_TIERS.map((item) => {
                  const active = tier === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileTap={{scale: 0.97}}
                      onClick={() => setTier(item.id)}
                      className={`px-3.5 py-3 text-left rounded-xl border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16429E] ${
                        active
                          ? 'bg-[#081B36] text-[#F6FAFE] border-[#081B36] shadow-sm'
                          : 'bg-[#E3ECF5] text-[#081B36] border-[#B9CCE0] hover:border-[#16429E]'
                      }`}
                    >
                      <span className="block text-xs font-bold">{item.id}</span>
                      <span
                        className={`mt-0.5 block text-[11px] font-medium ${
                          active ? 'text-[#C8D9EE]' : 'text-[#4B6382]'
                        }`}
                      >
                        {item.subtitle}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence initial={false}>
              {(service === 'Kitchens' || service === 'Wardrobes') && (
                <motion.div
                  initial={{opacity: 0, y: -6}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -6}}
                  transition={{duration: 0.2, ease: EASE_OUT}}
                  className="pt-4 border-t border-[#D3E0EE] flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <span className="block text-xs font-bold text-[#081B36]">
                      {service === 'Kitchens'
                        ? 'Number of Kitchens (Main + Prep)'
                        : 'Number of Wardrobe Bays / Suites'}
                    </span>
                    <span className="text-[11px] font-medium text-[#4B6382]">
                      Adjust when designing multiple floors or bedrooms
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1 p-1 bg-[#E3ECF5] rounded-xl border border-[#B9CCE0]">
                    {[1, 2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setUnitCount(num)}
                        className={`w-9 h-8 text-xs font-bold rounded-lg transition-colors tabular-nums cursor-pointer ${
                          unitCount === num
                            ? 'bg-[#F6FAFE] text-[#081B36] shadow-xs border border-[#B89242]/50'
                            : 'text-[#2A4261] hover:text-[#081B36]'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="text-xs font-medium text-[#4B6382] pt-2 border-t border-[#D3E0EE]">
              2026 Islamabad benchmark rates · Includes material boards, hardware &amp; installation
            </p>
          </motion.div>

          {/* Right Side: Live Estimate & Breakdown Card */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.5, delay: 0.08, ease: EASE_OUT}}
            className="lg:col-span-6 bg-[#F6FAFE] rounded-2xl border-2 border-[#B89242]/65 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_18px_46px_-18px_rgba(8,27,54,0.18)]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D3E0EE]">
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#16429E]">
                  Live Studio Estimate
                </span>
                <span className="text-xs font-mono font-semibold text-[#2A4261]">
                  {result.service} · {result.scale} · {result.tier}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4B6382]">
                  Estimated Budget Range
                </p>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${result.minCost}-${result.maxCost}`}
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -6}}
                    transition={{duration: 0.18, ease: EASE_OUT}}
                  >
                    <p className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#081B36] tabular-nums tracking-tight">
                      {formatPkr(result.minCost)} — {formatPkr(result.maxCost)}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-[#2A4261] tabular-nums">
                      Midpoint Estimate:{' '}
                      <span className="font-bold text-[#081B36]">{formatPkr(result.baseCost)}</span> ·{' '}
                      {result.warrantyText}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* 3-Tier Quick Compare */}
              <div className="mt-6 grid grid-cols-3 gap-2.5">
                {result.allTiers.map((item) => {
                  const isCurrent = item.tier === tier;
                  return (
                    <motion.button
                      key={item.tier}
                      type="button"
                      whileTap={{scale: 0.97}}
                      onClick={() => setTier(item.tier)}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#DCE8F6] border-[#16429E] shadow-xs'
                          : 'bg-[#E9F0F8] border-[#B9CCE0] hover:border-[#16429E]'
                      }`}
                    >
                      <span className="block text-[11px] font-bold text-[#2A4261]">
                        {item.tier}
                      </span>
                      <span className="mt-1 block text-xs sm:text-sm font-extrabold text-[#081B36] tabular-nums">
                        {formatPkr(item.baseCost)}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Cost Allocation Bar */}
              <div className="mt-6 pt-5 border-t border-[#D3E0EE]">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-extrabold uppercase tracking-wider text-[#081B36]">
                    Estimated Cost Allocation
                  </span>
                  <span className="text-[#2A4261] font-mono font-bold tabular-nums">{result.timelineText}</span>
                </div>

                <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-[#DCE7F2]">
                  <motion.div
                    initial={false}
                    animate={{scaleX: 1}}
                    style={{width: `${materialsPct}%`, transformOrigin: 'left'}}
                    className="bg-[#081B36]"
                    title={`Finishes & Surfaces ${materialsPct}%`}
                  />
                  <motion.div
                    initial={false}
                    animate={{scaleX: 1}}
                    style={{width: `${hardwarePct}%`, transformOrigin: 'left'}}
                    className="bg-[#16429E]"
                    title={`Hardware & Lighting ${hardwarePct}%`}
                  />
                  <motion.div
                    initial={false}
                    animate={{scaleX: 1}}
                    style={{width: `${laborPct}%`, transformOrigin: 'left'}}
                    className="bg-[#B89242]"
                    title={`Craft & Installation ${laborPct}%`}
                  />
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="block font-medium text-[#4B6382]">Materials ({materialsPct}%)</span>
                    <span className="font-extrabold text-[#081B36] tabular-nums">
                      {formatPkr(result.materialsCost)}
                    </span>
                  </div>
                  <div>
                    <span className="block font-medium text-[#4B6382]">Hardware ({hardwarePct}%)</span>
                    <span className="font-extrabold text-[#081B36] tabular-nums">
                      {formatPkr(result.hardwareCost)}
                    </span>
                  </div>
                  <div>
                    <span className="block font-medium text-[#4B6382]">Execution ({laborPct}%)</span>
                    <span className="font-extrabold text-[#081B36] tabular-nums">
                      {formatPkr(result.laborAndInstallCost)}
                    </span>
                  </div>
                </div>
              </div>

              <ul className="mt-5 pt-4 border-t border-[#D3E0EE] space-y-2">
                {result.includedItems.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-[#1A3150]">
                    <Check className="w-4 h-4 text-[#16429E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#D3E0EE] space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  href={buildWhatsappEstimateUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{y: -1}}
                  whileTap={{scale: 0.98}}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-bold text-white bg-[#081B36] border border-[#B89242]/55 rounded-xl hover:bg-[#16429E] transition-colors whitespace-nowrap shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Estimate on WhatsApp</span>
                </motion.a>

                <motion.button
                  type="button"
                  whileHover={{y: -1}}
                  whileTap={{scale: 0.98}}
                  onClick={() =>
                    onBookSiteVisit(
                      `BOQ Estimate: ${result.service} · ${result.scale} · ${result.tier} (${formatPkr(result.minCost)} – ${formatPkr(result.maxCost)})`,
                      result.scale,
                      result.service,
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-sm font-bold text-[#081B36] bg-[#E3ECF5] border border-[#B0C6DD] rounded-xl hover:border-[#16429E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book Site Visit</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#4B6382]">
                <span>Receive 2–3 spatial layout concepts &amp; itemized BOQ in 24 hours.</span>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex items-center gap-1 font-extrabold text-[#081B36] hover:text-[#16429E]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Or Call {STUDIO_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
