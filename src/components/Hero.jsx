import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Download,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import heroPortrait from '../assets/image.JPG';
import resumePdf from '../assets/resume.pdf';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const ROLES = [
  {
    id: 'frontend',
    title: 'Frontend Developer',
    subtitle: 'React · Tailwind CSS · Motion UI',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Web Builder',
    subtitle: 'Node.js · REST APIs · DBMS',
  },
  {
    id: 'cse',
    title: 'B.Tech CSE Undergrad',
    subtitle: 'Java · Data Structures · Algorithms',
  },
];

const SOCIAL_LINKS = [
  {
    Icon: FaInstagram,
    label: 'Instagram',
    href: 'https://www.instagram.com/mohammadtaffique',
    accentClass:
      'hover:border-pink-500/45 hover:text-pink-600 dark:hover:text-pink-400',
  },
  {
    Icon: FaGithub,
    label: 'GitHub',
    href: 'https://github.com/Tabrez777/My_Portfolio',
    accentClass:
      'hover:border-purple-500/45 hover:text-purple-600 dark:hover:text-purple-400',
  },
  {
    Icon: FaLinkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/md-taffique-b2b4052a4/',
    accentClass:
      'hover:border-blue-500/45 hover:text-blue-600 dark:hover:text-blue-400',
  },
];

const HERO_PILLARS = [
  {
    id: 'stack',
    icon: Terminal,
    label: 'Core Stack',
    value: 'React · Java · DSA',
    href: '#skills',
  },
  {
    id: 'builds',
    icon: Sparkles,
    label: '2026 Highlights',
    value: '3 Apps · 3 Hackathons',
    href: '#projects',
  },
];

/**
 * Glassmorphic hero surface with pointer-tracking crimson radial spotlight.
 */
const HeroSpotlightCard = ({
  children,
  className = '',
  radius = 220,
  as = 'div',
  ...rest
}) => {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-radius);
  const mouseY = useMotionValue(-radius);

  const spotlight = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, rgba(239, 68, 68, 0.16), transparent 78%)`;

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
      className={`group relative overflow-hidden rounded-2xl border border-gray-200/80 dark:border-gray-800/90 bg-white/60 dark:bg-gray-900/55 backdrop-blur-md shadow-lg shadow-black/5 dark:shadow-black/30 ${className}`}
      {...rest}
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: spotlight }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </Component>
  );
};

/**
 * Interactive cycling role ticker pill with manual step and hover pause.
 */
const RoleTicker = () => {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return undefined;

    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3400);

    return () => clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  const currentRole = ROLES[roleIndex];

  return (
    <motion.button
      type="button"
      onClick={() => setRoleIndex((prev) => (prev + 1) % ROLES.length)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      aria-label={`Current role: ${currentRole.title}. Click to cycle roles.`}
      className="group inline-flex flex-wrap items-center gap-3 max-w-full px-4 py-2.5 rounded-2xl border border-gray-200/85 dark:border-gray-800/90 bg-white/65 dark:bg-gray-900/60 backdrop-blur-md hover:border-red-500/45 transition-colors cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
    >
      <span className="font-mono text-xs font-semibold text-red-600 dark:text-red-400 select-none">
        &lt;/&gt;
      </span>

      <div className="min-w-[195px] sm:min-w-[235px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRole.id}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 8, filter: 'blur(3px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, filter: 'blur(3px)' }
            }
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          >
            <div className="text-sm sm:text-base font-bold font-mono text-gray-900 dark:text-white leading-tight">
              {currentRole.title}
            </div>
            <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
              {currentRole.subtitle}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive step indicator dots */}
      <div className="flex items-center gap-1 ml-1" aria-hidden="true">
        {ROLES.map((role, idx) => (
          <span
            key={role.id}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === roleIndex
                ? 'w-4 bg-red-600 dark:bg-red-400'
                : 'w-1.5 bg-gray-300 dark:bg-gray-700 group-hover:bg-red-400/50'
            }`}
          />
        ))}
      </div>
    </motion.button>
  );
};

/**
 * Interactive 3D tilt visual portrait showcase breaking the generic circular hero template.
 */
const HeroVisualStage = () => {
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  const rotateX = useSpring(useTransform(pointerY, [0, 1], [6, -6]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-7, 7]), {
    stiffness: 220,
    damping: 22,
  });

  const specularGradient = useMotionTemplate`radial-gradient(300px circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.25), rgba(239, 68, 68, 0.12) 45%, transparent 75%)`;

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
    <div className="w-full max-w-md mx-auto lg:max-w-none flex flex-col gap-3.5">
      <motion.div
        initial={
          prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 20 }
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT_EXPO }}
        style={{
          transformPerspective: 1200,
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="group relative rounded-3xl p-3 sm:p-3.5 border border-gray-200/85 dark:border-red-500/25 bg-white/65 dark:bg-gray-900/60 backdrop-blur-md shadow-[0_24px_55px_-15px_rgba(220,38,38,0.24),0_12px_28px_-10px_rgba(0,0,0,0.14)] dark:shadow-[0_28px_65px_-15px_rgba(220,38,38,0.34),0_18px_36px_-10px_rgba(0,0,0,0.75)]"
      >
        {/* Slow rotating orbital dashed accent behind top-right corner */}
        <motion.svg
          viewBox="0 0 140 140"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 30, repeat: Infinity, ease: 'linear' }
          }
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 -right-5 w-28 h-28 sm:-top-8 sm:-right-8 sm:w-36 sm:h-36 text-red-500/25 dark:text-red-400/25"
        >
          <circle
            cx="70"
            cy="70"
            r="56"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="5 8"
          />
        </motion.svg>

        {/* Portrait Viewport */}
        <div className="relative z-10 w-full aspect-[5/4.4] rounded-2xl overflow-hidden border border-gray-200/80 dark:border-white/10 bg-gray-900">
          <img
            src={heroPortrait}
            alt="Mohammad Taffique portrait"
            fetchPriority="high"
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />

          {/* Holographic specular sheen */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"
              style={{ background: specularGradient }}
            />
          )}

          {/* Top-left floating capability chip */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
            }
            className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-gray-950/75 text-white border border-white/15 backdrop-blur-md"
          >
            <Code2 size={12} className="text-red-400" />
            <span>React &amp; Motion</span>
          </motion.div>

          {/* Bottom identity strip */}
          <div className="absolute inset-x-0 bottom-0 p-4 pt-12 bg-linear-to-t from-gray-950/90 via-gray-950/45 to-transparent flex items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-red-300">
                KIIT · Bhubaneswar
              </p>
              <p className="text-base sm:text-lg font-bold text-white leading-tight">
                Mohammad Taffique
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/10 text-white border border-white/15 backdrop-blur-md shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span>Builder</span>
            </span>
          </div>
        </div>
      </motion.div>

      {/* Twin Quick-Glance Bento Sub-Cards */}
      <div className="grid grid-cols-2 gap-3.5">
        {HERO_PILLARS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <HeroSpotlightCard
              key={item.id}
              as="a"
              href={item.href}
              radius={170}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : 0.26 + idx * 0.08,
                ease: EASE_OUT_EXPO,
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="p-3.5 sm:p-4 hover:border-red-500/45 dark:hover:border-red-500/45 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="w-7 h-7 rounded-lg flex items-center justify-center bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400">
                  <Icon size={14} />
                </span>
                <ArrowUpRight
                  size={14}
                  className="text-gray-400 dark:text-gray-500 group-hover:text-red-600 dark:group-hover:text-red-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400">
                {item.label}
              </p>
              <p className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white mt-0.5 truncate">
                {item.value}
              </p>
            </HeroSpotlightCard>
          );
        })}
      </div>
    </div>
  );
};

const Hero = () => {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const orbShiftY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="min-h-screen flex items-center pt-10 pb-28 sm:pt-12 lg:py-16 lg:pb-24 px-4 sm:px-6 relative overflow-hidden"
    >
      {/* Matching ambient crimson background glows from sibling sections */}
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : orbShiftY }}
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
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
      </motion.div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Top Kinetic Telemetry Rail */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-gray-200/70 dark:border-red-500/15"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
              Available for internships &amp; collaborative builds
            </span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 text-xs font-mono text-gray-500 dark:text-gray-400">
            <MapPin size={13} className="text-red-500 dark:text-red-400" />
            <span>Bhubaneswar, Odisha · India</span>
          </div>
        </motion.div>

        {/* Main Asymmetric 12-Column Command Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7-Col Editorial Typography & Action Stage */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-red-600 dark:text-red-400 mb-3"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="text-4xl sm:text-6xl lg:text-[4.25rem] font-black tracking-tight leading-[1.04] text-gray-900 dark:text-white mb-5"
            >
              Mohammad{' '}
              <span className="relative inline-block bg-linear-to-r from-red-600 via-red-500 to-rose-500 dark:from-red-400 dark:via-red-500 dark:to-orange-400 bg-clip-text text-transparent">
                Taffique
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.75,
                    delay: 0.35,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="absolute -bottom-1 left-0 right-0 h-1 origin-left rounded-full bg-linear-to-r from-red-600 to-red-700/40"
                />
              </span>
            </motion.h1>

            {/* Interactive Role Switcher */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="mb-5"
            >
              <RoleTicker />
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: EASE_OUT_EXPO }}
              className="text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl text-gray-600 dark:text-gray-300 mb-7"
            >
              Crafting fast, responsive React interfaces and purposeful Framer
              Motion experiences — backed by core Computer Science foundations
              in Java, Data Structures, and DBMS.
            </motion.p>

            {/* Primary & Secondary Action Dock */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: EASE_OUT_EXPO }}
              className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto mb-7"
            >
              <motion.a
                href={resumePdf}
                download="Mohammad_Taffique_Resume.pdf"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-white bg-linear-to-r from-red-600 to-red-800 shadow-lg shadow-red-600/25 hover:shadow-[0_0_32px_rgba(220,38,38,0.6)] transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <Download size={17} />
                <span>Download Resume</span>
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-sm font-semibold border border-red-500/45 dark:border-red-500/40 bg-white/70 dark:bg-gray-900/60 backdrop-blur-md text-gray-900 dark:text-white hover:bg-red-600 hover:text-white hover:border-red-600 dark:hover:bg-red-600 dark:hover:border-red-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <Mail size={17} />
                <span>Mail Me</span>
              </motion.a>

              <motion.a
                href="#projects"
                whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                className="group inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-full"
              >
                <span>View Work</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </motion.a>
            </motion.div>

            {/* Connected Social Strip */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: EASE_OUT_EXPO }}
              className="flex items-center justify-center lg:justify-start gap-2.5"
            >
              <span className="text-xs font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400 mr-1">
                Connect
              </span>
              {SOCIAL_LINKS.map(({ Icon, label, href, accentClass }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.06 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-base border border-gray-200/90 dark:border-gray-800 bg-white/65 dark:bg-gray-900/60 backdrop-blur-md text-gray-700 dark:text-gray-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${accentClass}`}
                >
                  <Icon />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right 5-Col Interactive Portrait & Bento Pillars */}
          <div className="lg:col-span-5">
            <HeroVisualStage />
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 lg:mt-10 flex justify-center lg:justify-start"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border border-gray-200/80 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-md text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-500/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
              }
              className="inline-flex"
            >
              <ChevronDown size={14} className="text-red-500 dark:text-red-400" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
