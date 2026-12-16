import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import project1 from '../assets/project1.png';
import project2 from '../assets/project2.png';
import project3 from '../assets/project3.png';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const PROJECT_CATEGORIES = ['All', 'Full Stack', 'Frontend & UI'];

const PROJECTS_DATA = [
  {
    id: 'tez-music',
    number: '01',
    category: 'Full Stack',
    type: 'Audio Streaming Platform',
    title: 'Tez Music App',
    desc: 'A free Tilawat, Naats, and Qawwali streaming web app featuring instant search, category filters, guest listening, and playlist creation.',
    highlights: [
      'Live Search & Category Filters',
      'Guest & Account Playlists',
      'Responsive Dark Audio UI',
    ],
    tags: ['React Js', 'Tailwind CSS', 'Framer Motion', 'Node Js'],
    image: project1,
    imageBg: '#08080a',
    domain: 'tez-music-app.web.app',
    github: 'https://github.com/Tabrez777/naat-streaming-app',
    demo: 'https://tez-music-app.web.app/',
  },
  {
    id: 'calculator',
    number: '02',
    category: 'Frontend & UI',
    type: 'Interactive Utility App',
    title: 'Calculator',
    desc: 'A clean calculator web application with tactile circular keypad controls, instant light/dark theme switching, and a dedicated Scientific mode.',
    highlights: [
      'Standard & Scientific Modes',
      'Light / Dark Theme Switch',
      'High-Contrast Keypad Layout',
    ],
    tags: ['React Js', 'Tailwind CSS'],
    image: project2,
    imageBg: '#000000',
    domain: 'react-calculator-lilac-xi.vercel.app',
    github: 'https://github.com/Tabrez777/Calaulator',
    demo: 'https://react-calculator-lilac-xi.vercel.app/',
  },
  {
    id: 'tic-tac-toe',
    number: '03',
    category: 'Frontend & UI',
    type: 'Browser Strategy Game',
    title: 'Tic Tac Toe Game',
    desc: 'An engaging Tic Tac Toe game against an AI opponent with glowing win-line highlights, live player/AI/draw score tracking, and instant rematch.',
    highlights: [
      'Computer AI Opponent',
      'Live Scoreboard & Draw Counter',
      'Winning Line Neon Highlight',
    ],
    tags: ['React Js', 'Tailwind CSS', 'HTML'],
    image: project3,
    imageBg: '#111316',
    domain: 'tic-tac-toe-game-gold-eight.vercel.app',
    github: 'https://github.com/Tabrez777/TicTacToeGame',
    demo: 'https://tic-tac-toe-game-gold-eight.vercel.app/',
  },
];

/**
 * Interactive browser window preview frame with pointer-tracking crimson spotlight.
 */
const BrowserPreviewFrame = ({ project, onInspect }) => {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-220);
  const mouseY = useMotionValue(-220);

  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(239, 68, 68, 0.2), transparent 75%)`;

  const handleMouseMove = (event) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-220);
    mouseY.set(-220);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="group relative rounded-3xl p-2.5 sm:p-3 border border-gray-200/85 dark:border-gray-800/90 bg-white/65 dark:bg-gray-900/65 backdrop-blur-md shadow-[0_20px_50px_-15px_rgba(0,0,0,0.12)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)] hover:border-red-500/45 dark:hover:border-red-500/45 transition-colors duration-300 overflow-hidden"
    >
      {/* Pointer-following crimson glow */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: spotlight }}
        />
      )}

      {/* Browser Window Chrome */}
      <div className="relative z-10 rounded-2xl overflow-hidden border border-gray-200/80 dark:border-white/10 bg-gray-950">
        <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-gray-100/95 dark:bg-zinc-900/95 border-b border-gray-200/80 dark:border-white/10">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/85" />
          </div>

          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title} at ${project.domain}`}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-mono text-gray-600 dark:text-gray-300 bg-white/80 dark:bg-zinc-800/80 border border-gray-200/80 dark:border-white/10 hover:text-red-600 dark:hover:text-red-400 hover:border-red-500/40 transition-colors truncate max-w-[210px] sm:max-w-[270px]"
          >
            <Globe size={11} className="text-red-500 shrink-0" />
            <span className="truncate">{project.domain}</span>
          </a>

          <button
            type="button"
            onClick={() => onInspect(project)}
            aria-label={`Expand ${project.title} screenshot`}
            className="p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer shrink-0"
          >
            <Maximize2 size={13} />
          </button>
        </div>

        {/* App Viewport Surface (preserves dark app frames without cropping controls) */}
        <button
          type="button"
          onClick={() => onInspect(project)}
          aria-label={`Preview ${project.title} full screenshot`}
          className="relative block w-full aspect-[16/10] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          style={{ backgroundColor: project.imageBg }}
        >
          <img
            src={project.image}
            alt={`${project.title} live interface screenshot`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />

          <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-gray-950/85 text-white border border-white/15 backdrop-blur-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 shadow-lg">
            <Maximize2 size={13} className="text-red-400" />
            <span>Preview</span>
          </div>
        </button>
      </div>
    </motion.div>
  );
};

/**
 * Alternating Z-pattern editorial case-study row anchored to the vertical spine.
 */
const ProjectCaseStudyRow = ({ project, index, onInspect }) => {
  const rowRef = useRef(null);
  const rowInView = useInView(rowRef, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      ref={rowRef}
      layout
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
      animate={
        rowInView
          ? { opacity: 1, y: 0 }
          : prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 28 }
      }
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{
        layout: { type: 'spring', stiffness: 280, damping: 28 },
        duration: 0.55,
        ease: EASE_OUT_EXPO,
      }}
      className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
    >
      {/* Center Spine Milestone Badge (Desktop) */}
      <motion.div
        initial={prefersReducedMotion ? { scale: 1 } : { scale: 0 }}
        animate={rowInView ? { scale: 1 } : undefined}
        transition={{
          type: 'spring',
          stiffness: 340,
          damping: 22,
          delay: prefersReducedMotion ? 0 : 0.15,
        }}
        aria-hidden="true"
        className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full items-center justify-center font-mono text-xs font-bold tabular-nums text-white bg-linear-to-br from-red-600 to-red-800 border-2 border-white/80 dark:border-gray-900 shadow-[0_0_24px_rgba(220,38,38,0.45)]"
      >
        {project.number}
      </motion.div>

      {/* Visual Browser Column */}
      <div
        className={`lg:col-span-6 ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <BrowserPreviewFrame project={project} onInspect={onInspect} />
      </div>

      {/* Editorial Case-Study Brief Column */}
      <div
        className={`lg:col-span-6 ${
          isReversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="relative rounded-3xl border border-gray-200/80 dark:border-gray-800/90 bg-white/60 dark:bg-gray-900/55 backdrop-blur-md p-6 sm:p-8 shadow-xl shadow-black/5 dark:shadow-black/30">
          {/* Header Row: Index + Project Type */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-600 dark:text-red-300">
              <Layers size={13} />
              <span>{project.type}</span>
            </div>

            <span className="font-mono text-2xl sm:text-3xl font-black tracking-tight tabular-nums text-red-600/25 dark:text-red-400/25 select-none">
              {project.number}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-3">
            {project.title}
          </h3>

          <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300 mb-5">
            {project.desc}
          </p>

          {/* Key Capabilities */}
          <ul className="space-y-2 mb-6">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300"
              >
                <CheckCircle2
                  size={15}
                  className="text-red-600 dark:text-red-400 shrink-0"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium px-3 py-1 rounded-full border border-gray-200/90 dark:border-gray-700/80 bg-white/75 dark:bg-gray-800/60 text-gray-700 dark:text-gray-200"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="pt-5 border-t border-gray-200/80 dark:border-gray-800/80 flex flex-wrap items-center gap-3">
            {project.demo && (
              <motion.a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                aria-label={`Open ${project.title} live demo`}
                className="group/btn inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-linear-to-r from-red-600 to-red-800 shadow-md shadow-red-600/25 hover:shadow-[0_0_28px_rgba(220,38,38,0.55)] transition-shadow"
              >
                <ExternalLink size={15} />
                <span>Live Demo</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                />
              </motion.a>
            )}

            {project.github && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                aria-label={`View ${project.title} source code on GitHub`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium border border-gray-200 dark:border-gray-700/80 bg-white/75 dark:bg-gray-800/70 text-gray-800 dark:text-gray-200 hover:border-red-500/45 hover:text-red-600 dark:hover:text-red-400 transition-colors"
              >
                <FaGithub size={15} />
                <span>Source Code</span>
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

/**
 * Full-screen interactive screenshot modal with quick demo/source links.
 */
const ProjectLightbox = ({ project, onClose, onPrev, onNext }) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNext();
      if (event.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} screenshot preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-60 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.94, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, y: 12 }
            }
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl border border-white/15 bg-gray-950/95 p-4 sm:p-6 shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-red-400 uppercase tracking-wider">
                  <span>{project.number}</span>
                  <span>·</span>
                  <span>{project.type}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                  {project.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/5 text-gray-200 hover:bg-red-600/30 hover:border-red-400/50 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/5 text-gray-200 hover:bg-red-600/30 hover:border-red-400/50 transition-colors cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project preview"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/10 text-white hover:bg-red-600 hover:border-red-500 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Full App Frame */}
            <div
              className="relative w-full max-w-[min(100%,calc(66vh*1.6))] aspect-[16/10] mx-auto rounded-2xl overflow-hidden border border-white/10"
              style={{ backgroundColor: project.imageBg }}
            >
              <img
                src={project.image}
                alt={`${project.title} full screenshot`}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Footer Links */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-gray-400">
                Use ← / → keys to switch · Esc to close
              </span>

              <div className="flex items-center gap-2.5">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-white/15 bg-white/5 text-gray-200 hover:border-red-400/50 hover:text-white transition-colors"
                  >
                    <FaGithub size={14} />
                    <span>Code</span>
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-red-600 hover:bg-red-500 text-white transition-colors"
                  >
                    <ExternalLink size={14} />
                    <span>Open Live App</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Projects = () => {
  const sectionRef = useRef(null);
  const spineRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 'some' });
  const prefersReducedMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState('All');
  const [inspectedProjectId, setInspectedProjectId] = useState(null);

  const { scrollYProgress } = useScroll({
    target: spineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const inspectedProject =
    PROJECTS_DATA.find((item) => item.id === inspectedProjectId) || null;

  const handleStepPreview = (delta) => {
    if (!inspectedProjectId || filteredProjects.length === 0) return;
    const currentIdx = filteredProjects.findIndex(
      (item) => item.id === inspectedProjectId,
    );
    const baseIdx = currentIdx >= 0 ? currentIdx : 0;
    const nextIdx =
      (baseIdx + delta + filteredProjects.length) % filteredProjects.length;
    setInspectedProjectId(filteredProjects[nextIdx].id);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="min-h-screen py-24 pb-28 px-4 sm:px-6 overflow-hidden relative"
    >
      {/* Matching ambient crimson background glow from sibling sections */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.12, 1], opacity: [0.45, 0.75, 0.45] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 9, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute -top-40 -right-40 w-80 h-80 bg-red-500/10 dark:bg-red-500/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.15, 1], opacity: [0.45, 0.7, 0.45] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }
          }
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-500/10 dark:bg-red-500/5 rounded-full blur-3xl"
        />
      </div>

      <LayoutGroup id="projects-showcase">
        <div className="max-w-6xl mx-auto w-full relative z-10">
          {/* Editorial Header + Spring Filter Control */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-14 border-b border-gray-200/70 dark:border-red-500/15"
          >
            <div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-sm font-medium dark:text-gray-300 text-gray-700">
                  Selected Builds
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900 tracking-tight">
                Featured{' '}
                <span className="relative inline-block text-red-600 dark:text-red-400">
                  Projects
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : undefined}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.7,
                      delay: 0.25,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="absolute -bottom-1 left-0 right-0 h-0.5 origin-left rounded-full bg-linear-to-r from-red-500 to-red-700/40"
                  />
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                Deployed React applications — explore live previews, key features,
                and source repositories across audio streaming, utilities, and games.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 backdrop-blur-md self-center lg:self-end"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                const count =
                  category === 'All'
                    ? PROJECTS_DATA.length
                    : PROJECTS_DATA.filter((item) => item.category === category)
                        .length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                      isActive
                        ? 'text-white'
                        : 'text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projectsFilterPill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 380, damping: 30 }
                        }
                        className="absolute inset-0 rounded-xl bg-linear-to-r from-red-600 to-red-800 shadow-md shadow-red-600/25"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{category}</span>
                      <span
                        className={`text-[11px] tabular-nums px-1.5 py-0.5 rounded-md ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-gray-900/5 dark:bg-white/10 text-gray-500 dark:text-gray-400'
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Vertical Scroll-Driven Spine + Alternating Z-Pattern Case Studies */}
          <div ref={spineRef} className="relative">
            {/* Background & Animated Progress Spine (Desktop, shown when 2+ items connect) */}
            {filteredProjects.length > 1 && (
              <div
                aria-hidden="true"
                className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-6 bottom-6 w-0.5 bg-gray-200/80 dark:bg-gray-800/90 pointer-events-none"
              >
                <motion.div
                  className="w-full h-full origin-top bg-linear-to-b from-red-500 via-red-500 to-red-700 rounded-full shadow-[0_0_12px_rgba(220,38,38,0.45)]"
                  style={{ scaleY: prefersReducedMotion ? 1 : spineScaleY }}
                />
              </div>
            )}

            <motion.div layout className="space-y-14 lg:space-y-20">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <ProjectCaseStudyRow
                    key={project.id}
                    project={project}
                    index={idx}
                    onInspect={(selected) => setInspectedProjectId(selected.id)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </LayoutGroup>

      {/* High-Resolution Project Lightbox */}
      <ProjectLightbox
        project={inspectedProject}
        onClose={() => setInspectedProjectId(null)}
        onPrev={() => handleStepPreview(-1)}
        onNext={() => handleStepPreview(1)}
      />
    </section>
  );
};

export default Projects;
