import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import aboutPortrait from '../assets/about.jpg';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const CHAPTERS = [
  {
    id: 'story',
    number: '01',
    label: 'Story',
    icon: Sparkles,
    eyebrow: 'Builder Profile',
    heading: 'Code with Craft & Clarity',
    paragraphs: [
      "I'm Mohammad Taffique, a Computer Science undergraduate at KIIT, Bhubaneswar focused on building fast, interactive, and thoughtfully animated web experiences.",
      'I bridge expressive frontend engineering in React, Tailwind CSS, and Framer Motion with core computer science foundations in Java, Data Structures & Algorithms, and relational databases.',
    ],
    chips: [
      'React & Motion UI',
      'Java & OOP',
      'Data Structures',
      'DBMS & SQL',
      'Responsive Systems',
    ],
    highlights: [
      { label: 'Focus', value: 'Frontend & Full-Stack Web' },
      { label: 'Base', value: 'Bhubaneswar, Odisha' },
    ],
  },
  {
    id: 'journey',
    number: '02',
    label: 'Journey',
    icon: GraduationCap,
    eyebrow: 'Milestones',
    heading: 'Learning Through Shipping',
    timeline: [
      {
        period: '2026',
        title: 'Hackathons & Campus Builder Events',
        detail:
          'Competed in the Adobe University Hackathon, completed the 12-hour IGNITHON 2.0 offline sprint, and participated in Darted Pixels by GDG On Campus KIIT.',
      },
      {
        period: 'B.Tech CSE',
        title: 'KIIT School of Computer Science',
        detail:
          'Deepening core software engineering fundamentals across Java object-oriented design, algorithmic problem solving (DSA), and structured database systems (DBMS).',
      },
      {
        period: 'Live Web',
        title: 'Deployed Interactive Applications',
        detail:
          'Designed and shipped full browser apps including the Tez Music streaming platform, a dual-mode Calculator, and an AI-opponent Tic Tac Toe game.',
      },
    ],
  },
  {
    id: 'approach',
    number: '03',
    label: 'Approach',
    icon: Compass,
    eyebrow: 'Engineering Ethos',
    heading: 'How Every Build Takes Shape',
    principles: [
      {
        step: '01',
        title: 'Intentional Visual Hierarchy',
        detail:
          'Structured spacing, accessible contrast across light and dark modes, and responsive layouts built mobile-first.',
        icon: Layers,
      },
      {
        step: '02',
        title: 'Purposeful Physics & Motion',
        detail:
          'Spring-driven Framer Motion transitions that clarify state changes while honoring reduced-motion preferences.',
        icon: Cpu,
      },
      {
        step: '03',
        title: 'Maintainable Architecture',
        detail:
          'Modular React components backed by clean state patterns, algorithmic rigor, and reliable performance.',
        icon: Terminal,
      },
    ],
  },
];

const PORTFOLIO_STATS = [
  {
    id: 'apps',
    value: 3,
    suffix: '+',
    label: 'Live Web Apps',
    caption: 'Deployed React builds',
    href: '#projects',
  },
  {
    id: 'skills',
    value: 7,
    suffix: '',
    label: 'Core Stack',
    caption: 'Frontend, Java & DBMS',
    href: '#skills',
  },
  {
    id: 'milestones',
    value: 3,
    suffix: '',
    label: 'Hackathons',
    caption: 'Verified 2026 milestones',
    href: '#certificate',
  },
];

const SOCIAL_LINKS = [
  {
    Icon: FaInstagram,
    label: 'Instagram',
    handle: '@mohammadtaffique',
    href: 'https://www.instagram.com/mohammadtaffique',
    accentClass:
      'hover:border-pink-500/45 hover:text-pink-600 dark:hover:text-pink-400',
  },
  {
    Icon: FaGithub,
    label: 'GitHub',
    handle: 'Tabrez777',
    href: 'https://github.com/Tabrez777/My_Portfolio',
    accentClass:
      'hover:border-purple-500/45 hover:text-purple-600 dark:hover:text-purple-400',
  },
  {
    Icon: FaLinkedin,
    label: 'LinkedIn',
    handle: 'md-taffique',
    href: 'https://www.linkedin.com/in/md-taffique-b2b4052a4/',
    accentClass:
      'hover:border-blue-500/45 hover:text-blue-600 dark:hover:text-blue-400',
  },
];

const PORTRAIT_TAGS = ['React Js', 'Java', 'DSA', 'Tailwind'];

/**
 * Counts smoothly from 0 to target value when active, respecting reduced motion.
 */
const AnimatedCount = ({ value }) => {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);
  const motionVal = useMotionValue(0);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const controls = animate(motionVal, value, {
      duration: 0.9,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [value, motionVal, prefersReducedMotion]);

  return (
    <span className="tabular-nums">
      {prefersReducedMotion ? value : display}
    </span>
  );
};

/**
 * Glassmorphic bento surface with pointer-tracking crimson spotlight matching sibling sections.
 */
const SpotlightSurface = ({
  children,
  className = '',
  radius = 240,
  as = 'div',
  ...rest
}) => {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-radius);
  const mouseY = useMotionValue(-radius);

  const spotlight = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, rgba(239, 68, 68, 0.14), transparent 78%)`;

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handlePointerLeave = () => {
    mouseX.set(-radius);
    mouseY.set(-radius);
  };

  const Component = as === 'a' ? motion.a : motion.div;

  return (
    <Component
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative overflow-hidden rounded-3xl border border-gray-200/80 dark:border-gray-800/90 bg-white/60 dark:bg-gray-900/55 backdrop-blur-md shadow-xl shadow-black/5 dark:shadow-black/30 ${className}`}
      {...rest}
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: spotlight }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
};

/**
 * Interactive 3D tilt portrait dossier card breaking the static blob template.
 */
const PortraitDossierCard = ({ isInView }) => {
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  const rotateX = useSpring(useTransform(pointerY, [0, 1], [5, -5]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-6, 6]), {
    stiffness: 220,
    damping: 24,
  });

  const specularSheen = useMotionTemplate`radial-gradient(300px circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.24), rgba(239, 68, 68, 0.1) 45%, transparent 75%)`;

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width;
    const normY = (event.clientY - rect.top) / rect.height;
    pointerX.set(normX);
    pointerY.set(normY);
    sheenX.set(normX * 100);
    sheenY.set(normY * 100);
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
    sheenX.set(50);
    sheenY.set(50);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
      animate={isInView ? { opacity: 1, x: 0 } : undefined}
      transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
      style={{
        transformPerspective: 1200,
        rotateX: prefersReducedMotion ? 0 : rotateX,
        rotateY: prefersReducedMotion ? 0 : rotateY,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative h-full rounded-3xl p-3.5 sm:p-4 border border-gray-200/85 dark:border-red-500/20 bg-white/65 dark:bg-gray-900/60 backdrop-blur-md shadow-[0_20px_50px_-15px_rgba(220,38,38,0.2),0_12px_28px_-10px_rgba(0,0,0,0.14)] dark:shadow-[0_24px_60px_-15px_rgba(220,38,38,0.28),0_18px_36px_-10px_rgba(0,0,0,0.7)] flex flex-col justify-between gap-4"
    >
      {/* Subtle ambient crimson corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 w-44 h-44 rounded-full bg-red-500/15 blur-3xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"
      />

      {/* Portrait Frame */}
      <div className="relative w-full aspect-[4/4.6] rounded-2xl overflow-hidden border border-gray-200/80 dark:border-white/10 bg-gray-900">
        <img
          src={aboutPortrait}
          alt="Mohammad Taffique holding a laptop in a modern office"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />

        {/* Specular holographic sheen on pointer move */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"
            style={{ background: specularSheen }}
          />
        )}

        {/* Top Floating HUD Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-gray-950/75 text-white border border-white/15 backdrop-blur-md">
            <MapPin size={12} className="text-red-400" />
            <span>KIIT · Bhubaneswar</span>
          </span>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-gray-950/75 text-white border border-white/15 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>Open to Build</span>
          </span>
        </div>

        {/* Bottom Identity Gradient Bar */}
        <div className="absolute inset-x-0 bottom-0 p-4 pt-12 bg-linear-to-t from-gray-950/90 via-gray-950/45 to-transparent">
          <p className="text-[11px] font-mono uppercase tracking-widest text-red-300 mb-0.5">
            B.Tech Computer Science
          </p>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Mohammad Taffique
          </h3>
          <p className="text-xs text-gray-300">
            Software &amp; Frontend Developer
          </p>
        </div>
      </div>

      {/* Compact Stack Footer inside Left Dossier */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-300">
          <Code2 size={14} className="text-red-600 dark:text-red-400 shrink-0" />
          <span>Core Stack</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PORTRAIT_TAGS.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2.5 py-0.5 rounded-full border border-gray-200/90 dark:border-gray-700/80 bg-white/75 dark:bg-gray-800/70 text-gray-700 dark:text-gray-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Interactive chapter switcher content card (Story / Journey / Approach).
 */
const NarrativeDossierCard = ({
  activeChapter,
  activeIndex,
  totalChapters,
  nextChapter,
  onSelectChapter,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const Icon = activeChapter.icon;

  return (
    <SpotlightSurface radius={300} className="p-6 sm:p-8 flex-1">
      <div
        role="tabpanel"
        id={`about-panel-${activeChapter.id}`}
        aria-labelledby={`about-tab-${activeChapter.id}`}
        className="flex flex-col justify-between h-full"
      >
        <div>
          <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-gray-200/80 dark:border-gray-800/80">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-600 dark:text-red-300">
              <Icon size={13} />
              <span>{activeChapter.eyebrow}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.span
                key={activeChapter.number}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                }
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="font-mono text-3xl sm:text-4xl font-black tracking-tighter tabular-nums text-red-600/20 dark:text-red-400/25 select-none leading-none"
              >
                {activeChapter.number}
              </motion.span>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeChapter.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12, filter: 'blur(4px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -12, filter: 'blur(4px)' }
              }
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-4">
                {activeChapter.heading}
              </h3>

              {activeChapter.id === 'story' && (
                <>
                  <div className="space-y-3 text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300 mb-5">
                    {activeChapter.paragraphs.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                    {activeChapter.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="px-3.5 py-2.5 rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/65 dark:bg-gray-950/35"
                      >
                        <span className="block text-[11px] font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400">
                          {item.label}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {activeChapter.chips.map((chip, idx) => (
                      <motion.span
                        key={chip}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, scale: 0.92, y: 6 }
                        }
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{
                          duration: 0.22,
                          delay: prefersReducedMotion ? 0 : idx * 0.04,
                        }}
                        className="text-xs font-medium px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-300"
                      >
                        {chip}
                      </motion.span>
                    ))}
                  </div>
                </>
              )}

              {activeChapter.id === 'journey' && (
                <ol className="relative space-y-4 pl-5 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-0.5 before:bg-linear-to-b before:from-red-500 before:to-red-700/25">
                  {activeChapter.timeline.map((item, idx) => (
                    <motion.li
                      key={item.title}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, x: 10 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: prefersReducedMotion ? 0 : idx * 0.07,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="relative"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-5 top-1.5 w-3 h-3 rounded-full bg-red-600 border-2 border-white dark:border-gray-900 shadow-[0_0_12px_rgba(220,38,38,0.6)]"
                      />
                      <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-wider text-red-600 dark:text-red-400 mb-0.5">
                        {item.period}
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed mt-0.5">
                        {item.detail}
                      </p>
                    </motion.li>
                  ))}
                </ol>
              )}

              {activeChapter.id === 'approach' && (
                <div className="space-y-3">
                  {activeChapter.principles.map((item, idx) => {
                    const PrincipleIcon = item.icon;
                    return (
                      <motion.div
                        key={item.step}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 10 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.25,
                          delay: prefersReducedMotion ? 0 : idx * 0.06,
                          ease: EASE_OUT_EXPO,
                        }}
                        className="flex items-start gap-3.5 p-3.5 rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/65 dark:bg-gray-950/35"
                      >
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400">
                          <PrincipleIcon size={17} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono text-red-600 dark:text-red-400">
                              {item.step}
                            </span>
                            <h4 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
                              {item.title}
                            </h4>
                          </div>
                          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed mt-0.5">
                            {item.detail}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Chapter Stepper */}
        <div className="mt-6 pt-4 border-t border-gray-200/70 dark:border-gray-800/70 flex items-center justify-between gap-3 text-xs text-gray-500 dark:text-gray-400">
          <span className="font-mono tabular-nums">
            Chapter {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(totalChapters).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => onSelectChapter(nextChapter.id)}
            className="inline-flex items-center gap-1.5 font-medium text-red-600 dark:text-red-400 hover:underline cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-md px-1"
          >
            <span>Next: {nextChapter.label}</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </SpotlightSurface>
  );
};

const About = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 'some' });
  const prefersReducedMotion = useReducedMotion();

  const [activeChapterId, setActiveChapterId] = useState(CHAPTERS[0].id);
  const activeChapterIndex = Math.max(
    0,
    CHAPTERS.findIndex((chapter) => chapter.id === activeChapterId),
  );
  const activeChapter = CHAPTERS[activeChapterIndex];
  const nextChapter =
    CHAPTERS[(activeChapterIndex + 1) % CHAPTERS.length];

  const handleTabKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (index + delta + CHAPTERS.length) % CHAPTERS.length;
    setActiveChapterId(CHAPTERS[nextIdx].id);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen flex items-center py-24 px-4 sm:px-6 overflow-hidden relative"
    >
      {/* Matching ambient crimson background glows from sibling sections */}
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

      <LayoutGroup id="about-showcase">
        <div className="max-w-6xl mx-auto w-full relative z-10">
          {/* Editorial Masthead + Spring Chapter Switcher */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-gray-200/70 dark:border-red-500/15"
          >
            <div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  About Me
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white tracking-tight leading-tight">
                Turning Ideas Into{' '}
                <span className="relative inline-block text-red-600 dark:text-red-400">
                  Digital Reality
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
                Explore the story, academic milestones, and engineering ethos
                behind every React interface and software build.
              </p>
            </div>

            {/* Interactive Chapter Switcher */}
            <div
              role="tablist"
              aria-label="About section chapters"
              className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 backdrop-blur-md self-center lg:self-end"
            >
              {CHAPTERS.map((chapter, idx) => {
                const isActive = chapter.id === activeChapterId;
                const TabIcon = chapter.icon;

                return (
                  <button
                    key={chapter.id}
                    id={`about-tab-${chapter.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`about-panel-${chapter.id}`}
                    onClick={() => setActiveChapterId(chapter.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, idx)}
                    className={`relative px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                      isActive
                        ? 'text-white'
                        : 'text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="aboutChapterPill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 380, damping: 30 }
                        }
                        className="absolute inset-0 rounded-xl bg-linear-to-r from-red-600 to-red-800 shadow-md shadow-red-600/25"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <TabIcon size={13} />
                      <span>{chapter.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Asymmetric 12-Column Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left 5-Col Interactive 3D Portrait Dossier */}
            <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
              <PortraitDossierCard isInView={isInView} />
            </div>

            {/* Right 7-Col Dynamic Bento Stack */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }
              }
              animate={isInView ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7 flex flex-col gap-5"
            >
              {/* Primary Interactive Narrative Card */}
              <NarrativeDossierCard
                activeChapter={activeChapter}
                activeIndex={activeChapterIndex}
                totalChapters={CHAPTERS.length}
                nextChapter={nextChapter}
                onSelectChapter={setActiveChapterId}
              />

              {/* Linked Portfolio Telemetry Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {PORTFOLIO_STATS.map((stat, idx) => (
                  <SpotlightSurface
                    key={stat.id}
                    as="a"
                    href={stat.href}
                    radius={180}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 16 }
                    }
                    animate={isInView ? { opacity: 1, y: 0 } : undefined}
                    transition={{
                      duration: 0.45,
                      delay: prefersReducedMotion ? 0 : 0.18 + idx * 0.06,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="p-4 sm:p-5 hover:border-red-500/45 dark:hover:border-red-500/45 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white leading-none">
                        <AnimatedCount value={isInView ? stat.value : 0} />
                        <span className="text-red-600 dark:text-red-400">
                          {stat.suffix}
                        </span>
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="text-gray-400 dark:text-gray-500 group-hover:text-red-600 dark:group-hover:text-red-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      />
                    </div>
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">
                      {stat.label}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {stat.caption}
                    </p>
                  </SpotlightSurface>
                ))}
              </div>

              {/* Social Connect & Primary CTA Dock */}
              <SpotlightSurface radius={260} className="p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                    {SOCIAL_LINKS.map(
                      ({ Icon, label, handle, href, accentClass }) => (
                        <motion.a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${label} (${handle})`}
                          whileHover={
                            prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }
                          }
                          whileTap={
                            prefersReducedMotion ? undefined : { scale: 0.96 }
                          }
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium border border-gray-200/90 dark:border-gray-700/80 bg-white/75 dark:bg-gray-800/70 text-gray-700 dark:text-gray-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${accentClass}`}
                        >
                          <Icon size={15} />
                          <span>{label}</span>
                        </motion.a>
                      ),
                    )}
                  </div>

                  <motion.a
                    href="#contact"
                    whileHover={
                      prefersReducedMotion ? undefined : { scale: 1.03 }
                    }
                    whileTap={
                      prefersReducedMotion ? undefined : { scale: 0.97 }
                    }
                    className="group/cta w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-linear-to-r from-red-600 to-red-800 shadow-md shadow-red-600/25 hover:shadow-[0_0_30px_rgba(220,38,38,0.6)] transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover/cta:translate-x-1"
                    />
                  </motion.a>
                </div>
              </SpotlightSurface>
            </motion.div>
          </div>
        </div>
      </LayoutGroup>
    </section>
  );
};

export default About;
