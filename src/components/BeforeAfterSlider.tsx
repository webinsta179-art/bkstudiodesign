import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, MoveHorizontal} from 'lucide-react';
import {BEFORE_AFTER_CASES} from '../data/studioData';
import {ResilientImage} from './ResilientImage';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function BeforeAfterSlider({onViewAll}: {onViewAll: () => void}) {
  const [activeCaseId, setActiveCaseId] = useState(BEFORE_AFTER_CASES[0].id);
  const [sliderPercent, setSliderPercent] = useState(50);

  const currentCase =
    BEFORE_AFTER_CASES.find((item) => item.id === activeCaseId) ?? BEFORE_AFTER_CASES[0];

  return (
    <section id="transformations" className="py-20 lg:py-24 bg-[#E3ECF5] border-y border-[#C7D6E6]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.5, ease: EASE_OUT}}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16429E]">
              Before &amp; After Studies
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#081B36] text-balance">
              From raw concrete to{' '}
              <span className="italic font-bold text-[#16429E]">calm sanctuary</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base font-medium text-[#2A4261]">
              Same brickwork, same floor slab — weeks apart. Slide to inspect the finished joinery, stone, and daylighting.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose room transformation"
            className="inline-flex items-center gap-1 p-1.5 bg-[#D4E2F0] rounded-xl self-start lg:self-auto border border-[#B5C9DF] shadow-xs"
          >
            {BEFORE_AFTER_CASES.map((item) => {
              const active = item.id === currentCase.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCaseId(item.id)}
                  className={`relative px-4 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16429E] ${
                    active ? 'text-[#081B36]' : 'text-[#2A4261] hover:text-[#081B36]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="transformationActiveTab"
                      transition={{type: 'spring', stiffness: 420, damping: 32}}
                      className="absolute inset-0 bg-[#F6FAFE] rounded-lg shadow-sm border border-[#B89242]/35"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-4 bg-[#F6FAFE] rounded-2xl border border-[#B9CCE0] shadow-[0_14px_38px_-16px_rgba(8,27,54,0.14)] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCase.id}
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.22, ease: EASE_OUT}}
              >
                <p className="text-xs font-mono font-bold text-[#16429E]">{currentCase.location}</p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#081B36]">
                  {currentCase.shortTitle}
                </h3>
                <p className="mt-2.5 text-sm font-medium text-[#2A4261] leading-relaxed">
                  {currentCase.subtitle}
                </p>

                <div className="mt-6 pt-5 border-t border-[#D3E0EE] space-y-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#081B36]">
                      Material &amp; Civil Scope
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#2A4261] leading-relaxed">
                      {currentCase.scope}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#081B36]">
                      Site Handover
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#2A4261]">{currentCase.timeline}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <motion.button
              type="button"
              whileHover={{y: -2}}
              whileTap={{scale: 0.98}}
              onClick={onViewAll}
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-4 text-xs font-bold text-[#081B36] bg-[#E3ECF5] border border-[#B0C6DD] rounded-xl hover:border-[#16429E] hover:text-[#16429E] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Browse Finished Rooms</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>

          <div className="lg:col-span-8 flex flex-col">
            <div className="group relative w-full aspect-4/3 sm:aspect-16/10 rounded-2xl overflow-hidden border border-[#B0C6DD] bg-[#D6E3F1] shadow-[0_18px_46px_-18px_rgba(8,27,54,0.2)] select-none flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCase.id}
                  initial={{opacity: 0.25}}
                  animate={{opacity: 1}}
                  exit={{opacity: 0.25}}
                  transition={{duration: 0.28}}
                  className="w-full h-full relative"
                >
                  <ResilientImage
                    src={currentCase.afterImage}
                    alt={`${currentCase.shortTitle} finished interior`}
                    title={currentCase.shortTitle}
                    className="w-full h-full object-cover"
                  />

                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{clipPath: `inset(0 ${100 - sliderPercent}% 0 0)`}}
                  >
                    <ResilientImage
                      src={currentCase.beforeImage}
                      alt={`${currentCase.shortTitle} grey structure before finishing`}
                      title={currentCase.beforeTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 w-0.5 bg-[#F6FAFE] shadow-sm pointer-events-none"
                style={{left: `${sliderPercent}%`}}
              >
                <motion.div
                  animate={{y: [-3, 3, -3]}}
                  transition={{duration: 3.2, repeat: Infinity, ease: 'easeInOut'}}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#081B36] text-white border-2 border-[#B89242] shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform"
                >
                  <MoveHorizontal className="w-4 h-4" />
                </motion.div>
              </div>

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                <span className="px-3.5 py-1.5 rounded-lg bg-[#F6FAFE]/95 text-[#081B36] text-[11px] font-extrabold tracking-wider border border-[#B9CCE0] shadow-xs">
                  {currentCase.beforeTitle}
                </span>
                <span className="px-3.5 py-1.5 rounded-lg bg-[#081B36]/92 text-[#F6FAFE] text-[11px] font-extrabold tracking-wider border border-[#B89242]/50 shadow-xs">
                  {currentCase.afterTitle}
                </span>
              </div>

              <input
                type="range"
                min={5}
                max={95}
                value={sliderPercent}
                onChange={(e) => setSliderPercent(Number(e.target.value))}
                aria-label={`Drag to compare before and after for ${currentCase.shortTitle}`}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B7391]">
              <span>Drag handle across photo to compare grey structure vs. completed space</span>
              <span className="font-mono tabular-nums text-[#0F2442]">
                {currentCase.shortTitle} · {sliderPercent}% revealed
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
