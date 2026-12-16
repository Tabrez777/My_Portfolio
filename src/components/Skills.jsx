import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import {
  Binary,
  ChevronLeft,
  ChevronRight,
  Database,
  Layers,
  Sparkles,
} from 'lucide-react';
import { FaJava, FaNodeJs, FaReact } from 'react-icons/fa';
import { SiJavascript, SiTailwindcss } from 'react-icons/si';

const CATEGORIES = ['All', 'Frontend', 'Core CS & Backend'];

const SKILLS_DATA = [
  {
    id: 'react',
    name: 'React Js',
    category: 'Frontend',
    domain: 'UI Library',
    level: 'Advanced',
    percent: 90,
    color: '#38BDF8',
    icon: FaReact,
    summary:
      'Building modular, component-driven web interfaces with clean hooks, state patterns, and fluid animations.',
    topics: [
      'Hooks & State',
      'Component Architecture',
      'Framer Motion',
      'SPA Performance',
    ],
    featuredInAll: true,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    domain: 'Design System',
    level: 'Expert',
    percent: 95,
    color: '#06B6D4',
    icon: SiTailwindcss,
    summary:
      'Crafting responsive layouts, dark and light theme tokens, and tactile glassmorphic UI systems at speed.',
    topics: [
      'Utility Systems',
      'Dark / Light Tokens',
      'Responsive Grids',
      'Micro-Interactions',
    ],
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Core CS & Backend',
    domain: 'Core Language',
    level: 'Proficient',
    percent: 85,
    color: '#F97316',
    icon: FaJava,
    badge: 'Core CS',
    summary:
      'Writing structured, object-oriented Java programs backed by the Collections framework, generics, and clean OOP.',
    topics: [
      'OOP & SOLID',
      'Collections API',
      'Streams & Lambdas',
      'Exception Handling',
    ],
  },
  {
    id: 'dsa',
    name: 'DSA',
    category: 'Core CS & Backend',
    domain: 'Problem Solving',
    level: 'Proficient',
    percent: 82,
    color: '#EF4444',
    icon: Binary,
    badge: 'Core CS',
    summary:
      'Solving algorithmic challenges using optimal data structures, recursion, graph traversal, and complexity analysis.',
    topics: [
      'Trees & Graphs',
      'Dynamic Programming',
      'Sliding Window',
      'Time & Space Complexity',
    ],
  },
  {
    id: 'dbms',
    name: 'DBMS',
    category: 'Core CS & Backend',
    domain: 'Data Architecture',
    level: 'Proficient',
    percent: 80,
    color: '#10B981',
    icon: Database,
    badge: 'Core CS',
    summary:
      'Designing normalized relational schemas, writing optimized SQL queries, and ensuring ACID transaction safety.',
    topics: [
      'SQL & Joins',
      'Normalization',
      'ACID Properties',
      'Indexing & ER Models',
    ],
  },
  {
    id: 'node',
    name: 'Node Js',
    category: 'Core CS & Backend',
    domain: 'Backend Runtime',
    level: 'Intermediate+',
    percent: 75,
    color: '#22C55E',
    icon: FaNodeJs,
    summary:
      'Building asynchronous server-side logic, RESTful endpoints, and API integrations that connect cleanly to clients.',
    topics: [
      'RESTful APIs',
      'Async Event Loop',
      'Middleware & Routing',
      'Data Validation',
    ],
  },
  {
    id: 'javascript',
    name: 'Javascript',
    category: 'Frontend',
    domain: 'Web Language',
    level: 'Intermediate+',
    percent: 72,
    color: '#EAB308',
    icon: SiJavascript,
    summary:
      'Powering interactive browser workflows with modern ES6+ syntax, asynchronous promises, and functional patterns.',
    topics: [
      'ES6+ & Closures',
      'Async / Promises',
      'DOM & Web APIs',
      'Functional Helpers',
    ],
  },
];

const MARQUEE_TOKENS = [
  'React Js',
  'Java',
  'Data Structures & Algorithms',
  'DBMS & SQL',
  'Tailwind CSS',
  'Node Js',
  'JavaScript ES6+',
  'Object-Oriented Programming',
  'Dynamic Programming',
  'ACID & Indexing',
  'Framer Motion',
  'REST APIs',
];

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

/**
 * Smoothly counts from 0 up to the target numeric value using Framer Motion.
 */
const AnimatedNumber = ({ value }) => {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);
  const motionVal = useMotionValue(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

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
 * Interactive telemetry spotlight showing a detailed breakdown of the selected skill.
 */
const SkillSpotlight = ({
  skill,
  activeIndex,
  totalCount,
  isInView,
  onPrev,
  onNext,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const Icon = skill.icon;

  const size = 164;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2 - 8;
  const circumference = 2 * Math.PI * radius;
  const targetPercent = isInView ? skill.percent : 0;
  const strokeOffset =
    circumference - (targetPercent / 100) * circumference;

  return (
    <div className="relative rounded-3xl border border-gray-200/80 dark:border-gray-800/90 bg-white/60 dark:bg-gray-900/55 backdrop-blur-md p-6 sm:p-8 shadow-xl shadow-black/5 dark:shadow-black/30 overflow-hidden h-full flex flex-col justify-between">
      {/* Subtle accent glow tuned to active skill while honoring red theme */}
      <motion.div
        key={`glow-${skill.id}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.18 }}
        transition={{ duration: 0.5 }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl"
        style={{ backgroundColor: skill.color }}
      />

      <div>
        {/* Top bar: counter & quick stepper */}
        <div className="flex items-center justify-between gap-3 mb-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-semibold tracking-wide text-red-600 dark:text-red-300">
            <Sparkles size={13} />
            <span>Skill Spotlight</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono tabular-nums text-gray-500 dark:text-gray-400 mr-1">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(totalCount).padStart(2, '0')}
            </span>
            <motion.button
              type="button"
              onClick={onPrev}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              aria-label="Previous skill"
              className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-200 dark:border-gray-700/80 bg-white/70 dark:bg-gray-800/70 text-gray-700 dark:text-gray-300 hover:border-red-500/40 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
            >
              <ChevronLeft size={16} />
            </motion.button>
            <motion.button
              type="button"
              onClick={onNext}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              aria-label="Next skill"
              className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-200 dark:border-gray-700/80 bg-white/70 dark:bg-gray-800/70 text-gray-700 dark:text-gray-300 hover:border-red-500/40 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
            >
              <ChevronRight size={16} />
            </motion.button>
          </div>
        </div>

        {/* Animated Radial Ring & Identity */}
        <AnimatePresence mode="wait">
          <motion.div
            key={skill.id}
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
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="relative z-10"
          >
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-6 mb-6">
              <div
                className="relative shrink-0 flex items-center justify-center"
                style={{ width: size, height: size }}
              >
                {/* Slow rotating outer orbital ring */}
                <motion.svg
                  width={size}
                  height={size}
                  viewBox={`0 0 ${size} ${size}`}
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 28, repeat: Infinity, ease: 'linear' }
                  }
                  className="absolute inset-0 text-red-500/25 dark:text-red-400/25"
                  aria-hidden="true"
                >
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius + 10}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="4 8"
                  />
                </motion.svg>

                {/* Main proficiency SVG ring */}
                <svg
                  width={size}
                  height={size}
                  viewBox={`0 0 ${size} ${size}`}
                  className="-rotate-90"
                >
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                    className="text-gray-200/80 dark:text-gray-800"
                  />
                  <motion.circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={skill.color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: strokeOffset }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 1,
                      ease: EASE_OUT_EXPO,
                    }}
                    style={{
                      filter: `drop-shadow(0 0 8px ${skill.color}55)`,
                    }}
                  />
                </svg>

                {/* Center readout */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-1"
                    style={{
                      backgroundColor: `${skill.color}1a`,
                      color: skill.color,
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <div className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white leading-none">
                    <AnimatedNumber value={targetPercent} />
                    <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                      %
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-center sm:text-left lg:text-center xl:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start lg:justify-center xl:justify-start gap-2 mb-2">
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-gray-900/5 dark:bg-white/10 text-gray-700 dark:text-gray-300">
                    {skill.domain}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-300">
                    {skill.level}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {skill.name}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {skill.summary}
                </p>
              </div>
            </div>

            {/* Key competencies chips */}
            <div className="pt-5 border-t border-gray-200/80 dark:border-gray-800/80">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                Core Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {skill.topics.map((topic, idx) => (
                  <motion.span
                    key={topic}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.9, y: 6 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: prefersReducedMotion ? 0 : idx * 0.05,
                    }}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200/90 dark:border-gray-700/80 bg-white/75 dark:bg-gray-800/60 text-gray-800 dark:text-gray-200"
                  >
                    {topic}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer guidance */}
      <div className="mt-6 pt-4 border-t border-gray-200/70 dark:border-gray-800/70 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 relative z-10">
        <span className="flex items-center gap-1.5">
          <Layers size={14} className="text-red-500 dark:text-red-400" />
          Select any module to inspect details
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-red-600 dark:text-red-400">
          {skill.category}
        </span>
      </div>
    </div>
  );
};

/**
 * Interactive Bento skill card with cursor-tracking glass spotlight and spring selection state.
 */
const SkillBentoCard = ({
  skill,
  isSelected,
  isWide,
  isInView,
  index,
  onSelect,
  ref,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const Icon = skill.icon;

  const spotlightBg = useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, rgba(239, 68, 68, 0.14), transparent 80%)`;

  const handleMouseMove = (event) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-200);
    mouseY.set(-200);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      layout
      onClick={() => onSelect(skill.id)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-pressed={isSelected}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={
        isInView
          ? { opacity: 1, y: 0 }
          : prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 18 }
      }
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
      transition={{
        layout: { type: 'spring', stiffness: 320, damping: 28 },
        opacity: { duration: 0.3, delay: isInView ? index * 0.045 : 0 },
        y: {
          duration: 0.4,
          delay: isInView ? index * 0.045 : 0,
          ease: EASE_OUT_EXPO,
        },
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
      className={`group relative text-left w-full rounded-2xl p-5 border backdrop-blur-md transition-colors duration-300 cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
        isWide ? 'sm:col-span-2' : ''
      } ${
        isSelected
          ? 'border-red-500/60 dark:border-red-400/60 bg-white/80 dark:bg-gray-900/75 shadow-[0_14px_34px_-12px_rgba(220,38,38,0.3)]'
          : 'border-gray-200/80 dark:border-gray-800/90 bg-white/55 dark:bg-gray-900/50 hover:border-red-500/40 dark:hover:border-red-500/40'
      }`}
    >
      {/* Pointer-following soft crimson glow */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: spotlightBg }}
        />
      )}

      {/* Active shared-layout indicator bar on top edge */}
      {isSelected && (
        <motion.div
          layoutId="activeSkillCardAccent"
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          className="absolute top-0 left-5 right-5 h-0.5 rounded-full bg-linear-to-r from-red-500 via-red-400 to-red-600"
        />
      )}

      <div className="relative z-10 flex flex-col justify-between h-full gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
              style={{
                backgroundColor: `${skill.color}1c`,
                color: skill.color,
              }}
            >
              <Icon size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                  {skill.name}
                </h3>
                {skill.badge && (
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-300">
                    {skill.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {skill.domain}
              </p>
            </div>
          </div>

          <span className="text-sm font-bold tabular-nums text-gray-900 dark:text-white">
            {skill.percent}%
          </span>
        </div>

        {/* Wide card shows preview chips on desktop/tablet */}
        {isWide && (
          <div className="flex flex-wrap gap-1.5">
            {skill.topics.map((topic) => (
              <span
                key={topic}
                className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-gray-900/5 dark:bg-white/5 text-gray-600 dark:text-gray-300 border border-gray-200/70 dark:border-gray-800"
              >
                {topic}
              </span>
            ))}
          </div>
        )}

        {/* Animated Proficiency Bar */}
        <div>
          <div className="h-2 w-full rounded-full bg-gray-200/80 dark:bg-gray-800 overflow-hidden">
            <motion.div
              className="h-full rounded-full relative"
              style={{ backgroundColor: skill.color }}
              initial={{ width: prefersReducedMotion ? `${skill.percent}%` : '0%' }}
              animate={{
                width: isInView ? `${skill.percent}%` : '0%',
              }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.9,
                delay: isInView ? 0.1 + index * 0.05 : 0,
                ease: EASE_OUT_EXPO,
              }}
            />
          </div>
        </div>
      </div>
    </motion.button>
  );
};

const Skills = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 'some' });
  const prefersReducedMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedId, setSelectedId] = useState(SKILLS_DATA[0].id);

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'All') return SKILLS_DATA;
    return SKILLS_DATA.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  const activeSkillIndex = useMemo(() => {
    const idx = filteredSkills.findIndex((s) => s.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [filteredSkills, selectedId]);

  const activeSkill = filteredSkills[activeSkillIndex] || SKILLS_DATA[0];

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    const nextList =
      category === 'All'
        ? SKILLS_DATA
        : SKILLS_DATA.filter((s) => s.category === category);
    if (!nextList.some((s) => s.id === selectedId) && nextList.length > 0) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleStep = (delta) => {
    if (filteredSkills.length === 0) return;
    const nextIdx =
      (activeSkillIndex + delta + filteredSkills.length) % filteredSkills.length;
    setSelectedId(filteredSkills[nextIdx].id);
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="min-h-screen flex items-center py-24 px-4 sm:px-6 overflow-hidden relative"
    >
      {/* Matching ambient background glow from sibling sections */}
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

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Asymmetric Split Header + Segmented Category Control */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12"
        >
          <div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-sm font-medium dark:text-gray-300 text-gray-700">
                Expertise &amp; Core CS
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900 tracking-tight">
              Technical{' '}
              <span className="text-red-600 dark:text-red-400">Arsenal</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              Combining responsive React interfaces with strong computer science
              foundations in Java, DSA, and relational database systems.
            </p>
          </div>

          {/* Interactive Spring Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 backdrop-blur-md self-center lg:self-end"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? SKILLS_DATA.length
                  : SKILLS_DATA.filter((s) => s.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skillsCategoryPill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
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

        {/* Asymmetric Bento Stage: Spotlight Inspector + Skill Module Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }
            }
            animate={isInView ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <SkillSpotlight
              skill={activeSkill}
              activeIndex={activeSkillIndex}
              totalCount={filteredSkills.length}
              isInView={isInView}
              onPrev={() => handleStep(-1)}
              onNext={() => handleStep(1)}
            />
          </motion.div>

          <div className="lg:col-span-7">
            <LayoutGroup id="skills-bento-grid">
              <motion.div
                layout
                className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 h-full content-start"
              >
                <AnimatePresence mode="popLayout">
                  {filteredSkills.map((skill, index) => {
                    const isWide =
                      (activeCategory === 'All' ||
                        activeCategory === 'Frontend') &&
                      index === 0;

                    return (
                      <SkillBentoCard
                        key={skill.id}
                        skill={skill}
                        isSelected={activeSkill.id === skill.id}
                        isWide={isWide}
                        isInView={isInView}
                        index={index}
                        onSelect={setSelectedId}
                      />
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </LayoutGroup>
          </div>
        </div>

        {/* Kinetic Infinite Stack Ribbon */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.25, ease: EASE_OUT_EXPO }}
          className="mt-10 overflow-hidden py-3 border-y border-gray-200/60 dark:border-red-500/15 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <motion.div
            className="flex gap-3 w-max"
            animate={
              prefersReducedMotion ? undefined : { x: ['0%', '-50%'] }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 28, repeat: Infinity, ease: 'linear' }
            }
          >
            {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, idx) => (
              <span
                key={`${token}-${idx}`}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium border border-gray-200/80 dark:border-gray-800 bg-white/50 dark:bg-gray-900/45 text-gray-700 dark:text-gray-300 shrink-0"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-500/80" />
                {token}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
