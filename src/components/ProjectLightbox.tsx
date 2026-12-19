import {useEffect} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowUpRight, X} from 'lucide-react';
import {PortfolioProject} from '../data/studioData';
import {ResilientImage} from './ResilientImage';

interface ProjectLightboxProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onInquireSimilar: (project: PortfolioProject) => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProjectLightbox({project, onClose, onInquireSimilar}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081B36]/70 backdrop-blur-xs p-4 sm:p-6 md:p-10"
          onClick={onClose}
        >
          <motion.div
            initial={{opacity: 0, scale: 0.96, y: 14}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.97, y: 8}}
            transition={{duration: 0.26, ease: EASE_OUT}}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#F6FAFE] text-[#081B36] rounded-2xl border border-[#B89242]/55 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F6FAFE]/95 text-[#081B36] border border-[#B0C6DD] hover:bg-[#081B36] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16429E] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-[#DCE8F5] min-h-[280px] sm:min-h-[380px] lg:min-h-[540px]">
                <ResilientImage
                  src={project.image}
                  alt={`${project.title} in ${project.location}`}
                  title={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#16429E] font-mono font-bold tabular-nums">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.plotArea}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>

                  <h3
                    id="lightbox-project-title"
                    className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#081B36] text-balance"
                  >
                    {project.title}
                  </h3>

                  <p className="mt-1 text-sm font-bold text-[#16429E]">{project.location}</p>

                  <p className="mt-5 text-[15px] font-medium leading-relaxed text-[#1A3150]">
                    {project.summary}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#D3E0EE] space-y-4">
                    <div>
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#081B36]">
                        Client Brief &amp; Site Context
                      </h4>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-[#2A4261]">
                        {project.challenge}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#081B36]">
                        Interior Direction
                      </h4>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-[#2A4261]">
                        {project.solution}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#081B36]">
                        Curated Finishes
                      </h4>
                      <p className="mt-1.5 text-xs font-semibold text-[#2A4261] leading-relaxed">
                        {project.materials.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#D3E0EE] flex flex-wrap items-center justify-between gap-4">
                  <motion.button
                    type="button"
                    whileHover={{y: -1}}
                    whileTap={{scale: 0.97}}
                    onClick={() => onInquireSimilar(project)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#081B36] rounded-xl hover:bg-[#16429E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16429E]"
                  >
                    <span>Design a Similar Space</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-sm font-medium text-[#5B7391] hover:text-[#0F2442] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
