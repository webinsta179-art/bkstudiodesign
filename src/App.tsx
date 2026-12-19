import {useMemo, useState} from 'react';
import {AnimatePresence, motion, MotionConfig} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Menu,
  MessageCircle,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {BeforeAfterSlider} from './components/BeforeAfterSlider';
import {CircularLogo} from './components/CircularLogo';
import {ConsultationSection} from './components/ConsultationSection';
import {ProjectLightbox} from './components/ProjectLightbox';
import {ResilientImage} from './components/ResilientImage';
import {ScopePlanner} from './components/ScopePlanner';
import {
  CLIENT_REVIEWS,
  CalculatorService,
  EXPERTISE_CARDS,
  HERO_METRICS,
  INTERIOR_MOODBOARDS,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory,
  STUDIO_INFO,
} from './data/studioData';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Living & Dining',
  'Kitchens',
  'Suites & Baths',
  'Architecture',
];

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [activeMoodboardId, setActiveMoodboardId] = useState(INTERIOR_MOODBOARDS[0].id);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedCalcService, setSelectedCalcService] = useState<CalculatorService>('Kitchens');
  const [prefilledPlot, setPrefilledPlot] = useState<string | undefined>(undefined);
  const [prefilledService, setPrefilledService] = useState<string | undefined>(undefined);
  const [prefilledNote, setPrefilledNote] = useState<string | undefined>(undefined);

  const activeMoodboard = useMemo(
    () => INTERIOR_MOODBOARDS.find((board) => board.id === activeMoodboardId) ?? INTERIOR_MOODBOARDS[0],
    [activeMoodboardId],
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleBookFromCalculator = (summaryNote: string, scale: string, serviceLabel: string) => {
    setPrefilledPlot(scale);
    setPrefilledService(
      serviceLabel === 'Architecture'
        ? 'Architecture & Drawings'
        : serviceLabel === 'Turnkey'
          ? 'Complete Turnkey'
          : serviceLabel,
    );
    setPrefilledNote(summaryNote);
    scrollToSection('contact');
  };

  const handleBookFromMoodboard = () => {
    setPrefilledService('Complete Turnkey');
    setPrefilledNote(`Interested in the "${activeMoodboard.name}" interior palette (${activeMoodboard.roomFocus}).`);
    scrollToSection('contact');
  };

  const handleInquireSimilar = (project: PortfolioProject) => {
    setSelectedProject(null);
    setPrefilledPlot(
      project.plotArea.includes('1 Kanal')
        ? '1 Kanal'
        : project.plotArea.includes('14 Marla')
          ? '14 Marla'
          : project.plotArea.includes('10 Marla')
            ? '10 Marla'
            : 'Commercial',
    );
    setPrefilledService(
      project.category === 'Kitchens'
        ? 'Kitchens'
        : project.category === 'Architecture'
          ? 'Architecture & Drawings'
          : 'Complete Turnkey',
    );
    setPrefilledNote(`Interested in an interior similar to "${project.title}" (${project.plotArea}).`);
    setTimeout(() => {
      scrollToSection('contact');
    }, 80);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#EDF3FA] text-[#081B36]">
        {/* Top Bar Contract: Circular Logo + Bold Wordmark | 5 Single-Line Links | 1 Primary CTA */}
        <header className="sticky top-0 z-40 bg-[#EDF3FA]/94 backdrop-blur-md border-b border-[#B9CCE0]">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-17 flex items-center justify-between gap-8">
            <motion.a
              href="#top"
              whileHover={{scale: 1.02}}
              transition={{duration: 0.18, ease: EASE_OUT}}
              className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16429E]"
            >
              <CircularLogo size="sm" />
              <span className="font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-[#081B36]">
                {STUDIO_INFO.name}
              </span>
            </motion.a>

            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-6 text-sm font-bold text-[#2A4261]"
            >
              <a
                href="#moodboards"
                className="hover:text-[#081B36] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Moodboards
              </a>
              <a
                href="#services"
                className="hover:text-[#081B36] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Disciplines
              </a>
              <a
                href="#transformations"
                className="hover:text-[#081B36] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Transformations
              </a>
              <a
                href="#projects"
                className="hover:text-[#081B36] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Portfolio
              </a>
              <a
                href="#estimator"
                className="hover:text-[#081B36] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Cost Planner
              </a>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <motion.button
                type="button"
                whileHover={{y: -1}}
                whileTap={{scale: 0.97}}
                transition={{duration: 0.15}}
                onClick={() => scrollToSection('contact')}
                className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-wide text-white bg-[#081B36] border border-[#B89242]/55 rounded-xl hover:bg-[#16429E] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16429E]"
              >
                Book Site Visit
              </motion.button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#B0C6DD] text-[#081B36] hover:bg-[#E3ECF5] transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{opacity: 0, y: -8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.18, ease: EASE_OUT}}
                className="md:hidden border-t border-[#B9CCE0] bg-[#EDF3FA] px-6 py-5 space-y-3"
              >
                <nav className="flex flex-col space-y-2.5 text-sm font-bold text-[#1A3150]">
                  <a href="#moodboards" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#081B36]">
                    Moodboards
                  </a>
                  <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#081B36]">
                    Disciplines
                  </a>
                  <a href="#transformations" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#081B36]">
                    Transformations
                  </a>
                  <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#081B36]">
                    Portfolio
                  </a>
                  <a href="#estimator" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#081B36]">
                    Cost Planner
                  </a>
                </nav>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="w-full py-3 px-4 text-sm font-bold text-white bg-[#081B36] rounded-xl hover:bg-[#16429E] transition-colors cursor-pointer"
                >
                  Book Site Visit
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main id="top">
          {/* Section 1: Bold Luxury Light-Blue Hero with Floating Atelier Cards */}
          <section className="pt-10 pb-16 lg:pt-14 lg:pb-24 overflow-hidden">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-6 flex flex-col justify-between py-2">
                  <div>
                    <motion.p
                      initial={{opacity: 0, y: 12}}
                      animate={{opacity: 1, y: 0}}
                      transition={{duration: 0.45, ease: EASE_OUT}}
                      className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#16429E]"
                    >
                      Interior Architecture &amp; Bespoke Living · Multi Gardens B-17
                    </motion.p>
                    <motion.h1
                      initial={{opacity: 0, y: 18}}
                      animate={{opacity: 1, y: 0}}
                      transition={{duration: 0.55, delay: 0.06, ease: EASE_OUT}}
                      className="mt-4 font-display text-[clamp(2.75rem,4.9vw,4.35rem)] font-bold leading-[1.01] tracking-[-0.02em] text-[#081B36] text-balance"
                    >
                      Interiors sculpted for how you{' '}
                      <span className="italic font-bold text-[#16429E]">truly live</span>
                    </motion.h1>
                    <motion.p
                      initial={{opacity: 0, y: 16}}
                      animate={{opacity: 1, y: 0}}
                      transition={{duration: 0.55, delay: 0.14, ease: EASE_OUT}}
                      className="mt-5 text-base font-medium leading-relaxed text-[#2A4261] max-w-lg"
                    >
                      Mineral limewash salons, powder-blue shaker kitchens, fluted oak suites, and turnkey Marla residences tailored across Islamabad &amp; Rawalpindi.
                    </motion.p>
                  </div>

                  <motion.div
                    initial={{opacity: 0, y: 14}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.5, delay: 0.22, ease: EASE_OUT}}
                    className="mt-8 lg:mt-10 flex flex-wrap items-center gap-4"
                  >
                    <motion.button
                      type="button"
                      whileHover={{y: -2}}
                      whileTap={{scale: 0.98}}
                      transition={{duration: 0.16}}
                      onClick={() => scrollToSection('moodboards')}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#081B36] border border-[#B89242]/55 rounded-xl hover:bg-[#16429E] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16429E]"
                    >
                      <span>Explore Material Boards</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>

                    <motion.a
                      href={STUDIO_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{y: -2}}
                      whileTap={{scale: 0.98}}
                      transition={{duration: 0.16}}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-bold text-[#081B36] bg-[#F6FAFE] border border-[#B0C6DD] rounded-xl hover:border-[#16429E] transition-colors whitespace-nowrap shrink-0 shadow-xs"
                    >
                      <MessageCircle className="w-4 h-4 text-[#16429E]" />
                      <span>Chat on WhatsApp</span>
                    </motion.a>
                  </motion.div>
                </div>

                {/* Hero Right Visual with Floating Material Moodboard + Gold-Trimmed Trust Vignette */}
                <motion.div
                  initial={{opacity: 0, scale: 0.98, y: 12}}
                  animate={{opacity: 1, scale: 1, y: 0}}
                  transition={{duration: 0.65, delay: 0.1, ease: EASE_OUT}}
                  className="lg:col-span-6 relative pb-8 sm:pb-10 lg:pl-4"
                >
                  <div className="group relative h-[340px] sm:h-[430px] lg:h-[505px] rounded-2xl overflow-hidden border border-[#B0C6DD] bg-[#D6E3F1] shadow-[0_22px_52px_-20px_rgba(8,27,54,0.24)]">
                    <ResilientImage
                      src={STUDIO_INFO.heroImage}
                      alt="Sunlit living room salon designed by BK Design Studio with dusty slate-blue armchairs, bouclé sofa and travertine"
                      title="BK Design Studio Salon"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Floating Material Flat-lay Vignette */}
                  <motion.div
                    animate={{y: [-7, 7, -7]}}
                    transition={{duration: 6.2, repeat: Infinity, ease: 'easeInOut'}}
                    className="hidden sm:flex items-center gap-3.5 absolute bottom-0 left-0 lg:-left-4 bg-[#F6FAFE]/96 backdrop-blur-md border border-[#B89242]/55 rounded-xl p-3 pr-5 shadow-[0_18px_40px_-14px_rgba(8,27,54,0.24)] max-w-[315px]"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-[#B9CCE0] bg-[#DCE8F5]">
                      <ResilientImage
                        src={STUDIO_INFO.heroMaterialBoard}
                        alt="Slate linen, marble tile and European oak interior swatches"
                        title="Material Board"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#16429E]">
                        Curated Finish Palette
                      </p>
                      <p className="mt-0.5 font-display text-lg font-bold text-[#081B36] leading-tight">
                        Slate Linen · White Oak
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#4B6382]">
                        Physical samples in B-17 studio
                      </p>
                    </div>
                  </motion.div>

                  {/* Floating Trust Assurance Stamp */}
                  <motion.div
                    animate={{y: [5, -6, 5]}}
                    transition={{duration: 7.4, repeat: Infinity, ease: 'easeInOut'}}
                    className="hidden sm:block absolute top-5 right-5 bg-[#081B36]/92 backdrop-blur-md border border-[#B89242]/60 rounded-xl px-4 py-2.5 shadow-[0_14px_32px_-10px_rgba(8,27,54,0.38)]"
                  >
                    <p className="text-xs font-extrabold text-[#F6FAFE]">
                      117 Ijaz Ahmed Ave, B-17
                    </p>
                    <p className="text-[11px] font-semibold text-[#C8D9EE]">
                      Free 24h site visit · 5-Yr warranty
                    </p>
                  </motion.div>
                </motion.div>
              </div>

              {/* Bold Architectural Stat Strip */}
              <div className="mt-12 pt-8 border-t border-[#B9CCE0] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {HERO_METRICS.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{opacity: 0, y: 12}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.45, delay: 0.25 + idx * 0.06, ease: EASE_OUT}}
                  >
                    <p className="font-display text-3xl sm:text-4xl font-bold text-[#081B36] tabular-nums">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#4B6382]">
                      {item.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 2: Interactive Interior Material & Color Moodboard Atelier */}
          <section id="moodboards" className="py-20 lg:py-24 bg-[#E3ECF5] border-y border-[#B9CCE0]">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
              <motion.div
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.5, ease: EASE_OUT}}
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#16429E]">
                    Tactile Atelier &amp; Color Direction
                  </p>
                  <h2 className="mt-2.5 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#081B36] text-balance">
                    Feel the <span className="italic font-bold text-[#16429E]">material story</span> before we build
                  </h2>
                  <p className="mt-3 text-sm sm:text-base font-medium text-[#2A4261]">
                    Every home begins on our sample table — balancing daylight, limewash tones, timber grain, and tactile stonework.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Choose interior design moodboard"
                  className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#D4E2F0] rounded-xl border border-[#B0C6DD] self-start lg:self-auto shadow-xs"
                >
                  {INTERIOR_MOODBOARDS.map((board) => {
                    const active = board.id === activeMoodboard.id;
                    return (
                      <button
                        key={board.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveMoodboardId(board.id)}
                        className={`relative px-4 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16429E] ${
                          active ? 'text-[#081B36]' : 'text-[#2A4261] hover:text-[#081B36]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="moodboardActiveTab"
                            transition={{type: 'spring', stiffness: 420, damping: 32}}
                            className="absolute inset-0 bg-[#F6FAFE] rounded-lg shadow-sm border border-[#B89242]/40"
                          />
                        )}
                        <span className="relative z-10">{board.name}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMoodboard.id}
                  initial={{opacity: 0, y: 12}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -10}}
                  transition={{duration: 0.28, ease: EASE_OUT}}
                  className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
                >
                  {/* Left: Main Room Photo + Floating Secondary Finish Vignette */}
                  <div className="lg:col-span-7 relative pb-8 sm:pb-10">
                    <div className="aspect-4/3 w-full rounded-2xl overflow-hidden border border-[#B0C6DD] bg-[#D6E3F1] shadow-[0_20px_48px_-18px_rgba(8,27,54,0.2)]">
                      <ResilientImage
                        src={activeMoodboard.primaryPhoto}
                        alt={activeMoodboard.primaryCaption}
                        title={activeMoodboard.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <motion.div
                      animate={{y: [-6, 6, -6]}}
                      transition={{duration: 5.8, repeat: Infinity, ease: 'easeInOut'}}
                      className="hidden sm:block absolute bottom-0 right-4 lg:right-6 w-44 sm:w-54 aspect-4/3 rounded-xl overflow-hidden border-2 border-[#B89242]/75 shadow-[0_18px_40px_-14px_rgba(8,27,54,0.3)] bg-[#D6E3F1]"
                    >
                      <ResilientImage
                        src={activeMoodboard.boardPhoto}
                        alt={`${activeMoodboard.name} material board detail`}
                        title={activeMoodboard.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>

                    <p className="mt-3 text-xs font-mono font-bold text-[#2A4261]">
                      {activeMoodboard.primaryCaption} · {activeMoodboard.lightingTemp}
                    </p>
                  </div>

                  {/* Right: Swatches & Specification Story */}
                  <div className="lg:col-span-5 bg-[#F6FAFE] rounded-2xl border border-[#B9CCE0] shadow-[0_14px_38px_-16px_rgba(8,27,54,0.14)] p-6 sm:p-8 space-y-6">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#16429E]">
                        {activeMoodboard.roomFocus}
                      </p>
                      <h3 className="mt-1.5 font-display text-3xl font-bold text-[#081B36]">
                        {activeMoodboard.name}
                      </h3>
                      <p className="mt-3 text-sm font-medium text-[#2A4261] leading-relaxed">
                        {activeMoodboard.narrative}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-[#D3E0EE]">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#081B36] mb-3.5">
                        Palette &amp; Material Swatches
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {activeMoodboard.swatches.map((swatch, idx) => (
                          <motion.div
                            key={swatch.name}
                            whileHover={{y: -3}}
                            transition={{duration: 0.2, delay: idx * 0.01}}
                            className="flex items-center gap-3 p-2.5 rounded-xl bg-[#EDF3FA] border border-[#B9CCE0]"
                          >
                            <span
                              className="w-9 h-9 rounded-lg border border-[#9BB4CF] shrink-0 shadow-xs"
                              style={{backgroundColor: swatch.hex}}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#081B36] truncate">
                                {swatch.name}
                              </p>
                              <p className="text-[11px] font-medium text-[#4B6382] truncate">
                                {swatch.material}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[#D3E0EE] space-y-4">
                      <p className="text-xs font-semibold text-[#2A4261] leading-relaxed">
                        {activeMoodboard.finishes.join(' · ')}
                      </p>

                      <motion.button
                        type="button"
                        whileHover={{y: -1}}
                        whileTap={{scale: 0.98}}
                        onClick={handleBookFromMoodboard}
                        className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-4 text-xs font-bold text-white bg-[#081B36] border border-[#B89242]/55 rounded-xl hover:bg-[#16429E] transition-colors whitespace-nowrap cursor-pointer shadow-xs"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>View This Palette in Studio</span>
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* Section 3: Bold Interior Disciplines */}
          <section id="services" className="py-20 lg:py-24 bg-[#EDF3FA]">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
              <motion.div
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.5, ease: EASE_OUT}}
                className="flex flex-col md:flex-row md:items-end justify-between gap-6"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#16429E]">
                    Interior Disciplines
                  </p>
                  <h2 className="mt-2.5 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#081B36] text-balance">
                    Crafted for <span className="italic font-bold text-[#16429E]">Islamabad</span> residences
                  </h2>
                  <p className="mt-3 text-sm sm:text-base font-medium text-[#2A4261]">
                    Every room calibrated to light orientation, family privacy, and durable European joinery — across 5 Marla to 2 Kanal plots.
                  </p>
                </div>

                <motion.button
                  type="button"
                  whileHover={{y: -2}}
                  whileTap={{scale: 0.97}}
                  onClick={() => scrollToSection('estimator')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-white bg-[#16429E] rounded-xl hover:bg-[#081B36] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer shadow-xs"
                >
                  <span>Estimate Your Space</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </motion.div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {EXPERTISE_CARDS.map((card, idx) => (
                  <motion.article
                    key={card.id}
                    initial={{opacity: 0, y: 18}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, amount: 0.15}}
                    whileHover={{y: -6}}
                    transition={{duration: 0.45, delay: idx * 0.07, ease: EASE_OUT}}
                    className="group bg-[#F6FAFE] rounded-2xl border border-[#B9CCE0] hover:border-[#B89242] overflow-hidden flex flex-col justify-between transition-colors shadow-[0_12px_32px_-16px_rgba(8,27,54,0.12)]"
                  >
                    <div>
                      <div className="aspect-4/3 w-full overflow-hidden bg-[#D6E3F1] border-b border-[#B9CCE0]">
                        <ResilientImage
                          src={card.image}
                          alt={card.title}
                          title={card.title}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        />
                      </div>

                      <div className="p-5">
                        <div className="flex items-center justify-between gap-2 text-xs font-mono">
                          <span className="text-[#16429E] font-bold tabular-nums">
                            {card.startingPrice}
                          </span>
                          <span className="font-semibold text-[#4B6382]">{card.disciplineLabel}</span>
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-bold text-[#081B36]">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-xs font-medium leading-relaxed text-[#2A4261]">
                          {card.summary}
                        </p>
                        <p className="mt-4 pt-3.5 border-t border-[#D3E0EE] text-xs font-semibold text-[#4B6382] leading-relaxed">
                          {card.materialsLine}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCalcService(card.calculatorCategory);
                          scrollToSection('estimator');
                        }}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-[#081B36] group-hover:text-[#16429E] transition-colors cursor-pointer"
                      >
                        <span>Calculate Scope</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* Section 4: Before & After Transformation Showcase */}
          <BeforeAfterSlider onViewAll={() => scrollToSection('projects')} />

          {/* Section 5: Selected Interiors Lookbook + Reviews */}
          <section id="projects" className="py-20 lg:py-24 bg-[#EDF3FA]">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
              <motion.div
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.5, ease: EASE_OUT}}
                className="flex flex-col md:flex-row md:items-end justify-between gap-6"
              >
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#16429E]">
                    Completed Commissions
                  </p>
                  <h2 className="mt-2.5 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#081B36] text-balance">
                    Recent <span className="italic font-bold text-[#16429E]">Interiors</span>
                  </h2>
                  <p className="mt-2 text-sm font-medium text-[#2A4261]">
                    Explore rooms across Living &amp; Dining · Kitchens · Suites &amp; Baths · Architecture.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Filter projects by category"
                  className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#DCE7F4] rounded-xl border border-[#B0C6DD] self-start md:self-auto shadow-xs"
                >
                  {CATEGORIES.map((category) => {
                    const active = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveCategory(category)}
                        className={`relative px-4 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16429E] ${
                          active ? 'text-[#081B36]' : 'text-[#2A4261] hover:text-[#081B36]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="portfolioActiveTab"
                            transition={{type: 'spring', stiffness: 420, damping: 32}}
                            className="absolute inset-0 bg-[#F6FAFE] rounded-lg shadow-sm border border-[#B89242]/35"
                          />
                        )}
                        <span className="relative z-10">{category}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div layout className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project) => (
                    <motion.button
                      key={project.id}
                      layout
                      initial={{opacity: 0, scale: 0.96}}
                      animate={{opacity: 1, scale: 1}}
                      exit={{opacity: 0, scale: 0.96}}
                      whileHover={{y: -5}}
                      transition={{duration: 0.28, ease: EASE_OUT}}
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="group text-left bg-[#F6FAFE] rounded-2xl border border-[#B9CCE0] overflow-hidden flex flex-col justify-between hover:border-[#B89242] transition-colors cursor-pointer shadow-[0_12px_32px_-16px_rgba(8,27,54,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16429E]"
                    >
                      <div className="w-full aspect-4/3 overflow-hidden bg-[#D6E3F1] border-b border-[#B9CCE0]">
                        <ResilientImage
                          src={project.image}
                          alt={`${project.title} — ${project.location}`}
                          title={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        />
                      </div>

                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#16429E] font-mono font-bold tabular-nums">
                            <span>{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.plotArea}</span>
                          </div>
                          <h3 className="mt-1.5 font-display text-2xl font-bold text-[#081B36] group-hover:text-[#16429E] transition-colors">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-xs font-semibold text-[#4B6382]">{project.location}</p>
                          <p className="mt-2.5 text-sm font-medium text-[#2A4261] leading-relaxed line-clamp-2">
                            {project.summary}
                          </p>
                          <p className="mt-3 text-xs font-semibold text-[#4B6382]">
                            {project.highlights.join(' · ')}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#D3E0EE] flex items-center justify-between gap-3">
                          <div className="text-xs">
                            <p className="font-bold text-[#081B36]">{project.clientLabel}</p>
                            <p className="font-semibold text-[#4B6382] font-mono tabular-nums">
                              {project.year}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#081B36] group-hover:text-[#16429E]">
                            <span>Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Client Stories */}
              <div className="mt-20 pt-16 border-t border-[#B9CCE0]">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {CLIENT_REVIEWS.map((review, idx) => (
                    <motion.article
                      key={review.id}
                      initial={{opacity: 0, y: 16}}
                      whileInView={{opacity: 1, y: 0}}
                      viewport={{once: true, amount: 0.15}}
                      whileHover={{y: -4}}
                      transition={{duration: 0.45, delay: idx * 0.08, ease: EASE_OUT}}
                      className="bg-[#F6FAFE] rounded-2xl border border-[#B9CCE0] shadow-[0_12px_32px_-16px_rgba(8,27,54,0.12)] p-6 flex flex-col justify-between gap-5"
                    >
                      <div>
                        <div className="flex items-center gap-1 text-[#B89242]" aria-label="5 out of 5 stars">
                          {Array.from({length: 5}).map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        <p className="mt-3.5 text-sm font-semibold text-[#081B36] leading-relaxed">
                          “{review.quote}”
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#D3E0EE]">
                        <p className="text-sm font-extrabold text-[#081B36]">{review.clientName}</p>
                        <p className="text-xs font-semibold text-[#4B6382]">{review.locationLabel}</p>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Section 6: 30-Second BOQ & Cost Planner */}
          <ScopePlanner
            preselectedService={selectedCalcService}
            onBookSiteVisit={handleBookFromCalculator}
          />

          {/* Section 7: Material Library + Site Visit Booking */}
          <ConsultationSection
            prefilledPlot={prefilledPlot}
            prefilledService={prefilledService}
            prefilledNote={prefilledNote}
          />
        </main>

        {/* Soft Slate-Blue Footer with Circular Gold Logo */}
        <footer className="bg-[#DCE8F5] text-[#081B36] py-14 border-t border-[#B0C6DD]">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#B0C6DD]">
              <div className="md:col-span-5 space-y-3">
                <div className="flex items-center gap-3.5">
                  <CircularLogo size="lg" />
                  <div>
                    <p className="font-display text-2xl font-bold text-[#081B36]">
                      {STUDIO_INFO.name}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#16429E]">
                      Multi Gardens B-17 · Islamabad
                    </p>
                  </div>
                </div>
                <p className="text-sm font-medium text-[#2A4261] max-w-sm leading-relaxed">
                  Bespoke residential interiors, modular kitchens, wardrobes, lighting ceilings, and turnkey execution in Islamabad &amp; Rawalpindi.
                </p>
              </div>

              <div className="md:col-span-4 space-y-2 text-sm font-medium text-[#2A4261]">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#081B36]">
                  Studio &amp; Material Library
                </p>
                <p>
                  {STUDIO_INFO.addressLine1}, {STUDIO_INFO.addressLine2}
                </p>
                <p>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="font-mono tabular-nums font-extrabold text-[#081B36] hover:text-[#16429E] hover:underline underline-offset-4"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={STUDIO_INFO.googleMapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#16429E] hover:text-[#081B36] underline underline-offset-4"
                  >
                    <span>View Google Business Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </p>
              </div>

              <div className="md:col-span-3 space-y-2 text-sm font-semibold text-[#2A4261]">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#081B36]">
                  Explore
                </p>
                <nav className="flex flex-col space-y-1.5">
                  <a href="#moodboards" className="hover:text-[#081B36] transition-colors">
                    Material Moodboards
                  </a>
                  <a href="#services" className="hover:text-[#081B36] transition-colors">
                    Interior Disciplines
                  </a>
                  <a href="#transformations" className="hover:text-[#081B36] transition-colors">
                    Before &amp; After
                  </a>
                  <a href="#projects" className="hover:text-[#081B36] transition-colors">
                    Finished Interiors
                  </a>
                  <a href="#estimator" className="hover:text-[#081B36] transition-colors">
                    BOQ Cost Planner
                  </a>
                </nav>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-[#4B6382]">
              <span>© 2026 {STUDIO_INFO.name}. All rights reserved.</span>
              <span>{STUDIO_INFO.hours}</span>
            </div>
          </div>
        </footer>

        <ProjectLightbox
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onInquireSimilar={handleInquireSimilar}
        />
      </div>
    </MotionConfig>
  );
}
