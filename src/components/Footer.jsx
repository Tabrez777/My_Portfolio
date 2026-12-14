import React, { useRef } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Code2,
  Compass,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { FaGithub, FaHeart, FaInstagram, FaLinkedin } from 'react-icons/fa';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];
const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { num: '01', label: 'Home', href: '#home' },
  { num: '02', label: 'About', href: '#about' },
  { num: '03', label: 'Skills', href: '#skills' },
  { num: '04', label: 'Certificates', href: '#certificate' },
  { num: '05', label: 'Projects', href: '#projects' },
  { num: '06', label: 'Contact', href: '#contact' },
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

/**
 * Glassmorphic bento surface with pointer-tracking crimson spotlight matching sibling sections.
 */
const FooterSpotlightCard = ({
  children,
  className = '',
  radius = 240,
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

  return (
    <motion.div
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
    </motion.div>
  );
};

const Footer = () => {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-gray-200/70 dark:border-red-500/15 pt-16 pb-32 px-4 sm:px-6"
    >
      {/* Matching ambient crimson background glows from sibling sections */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.12, 1], opacity: [0.4, 0.7, 0.4] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 9, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute -top-32 -left-32 w-72 h-72 bg-red-500/10 dark:bg-red-500/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.15, 1], opacity: [0.4, 0.65, 0.4] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }
          }
          className="absolute -bottom-32 -right-32 w-72 h-72 bg-red-500/10 dark:bg-red-500/5 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Asymmetric Footer Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left 7-Col Editorial Sign-Off Card */}
          <FooterSpotlightCard
            radius={320}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }
            }
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between h-full gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                      Open to Internships &amp; Collaborations
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-500 dark:text-gray-400">
                    <MapPin size={13} className="text-red-500 dark:text-red-400" />
                    <span>Bhubaneswar, IN</span>
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white tracking-tight leading-tight mb-3">
                  Let&apos;s build something{' '}
                  <span className="relative inline-block text-red-600 dark:text-red-400">
                    impactful
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={isInView ? { scaleX: 1 } : undefined}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.7,
                        delay: 0.2,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="absolute -bottom-0.5 left-0 right-0 h-0.5 origin-left rounded-full bg-linear-to-r from-red-500 to-red-700/40"
                    />
                  </span>{' '}
                  together.
                </h2>

                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl">
                  From interactive React interfaces to solid Java &amp; DBMS
                  engineering — always excited to collaborate on thoughtful web
                  products and engineering challenges.
                </p>
              </div>

              <div className="pt-5 border-t border-gray-200/80 dark:border-gray-800/80 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 shrink-0">
                    <Code2 size={19} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white leading-tight">
                      Mohammad Taffique
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Frontend Developer · B.Tech CSE @ KIIT
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                  <motion.a
                    href="#contact"
                    whileHover={
                      prefersReducedMotion ? undefined : { scale: 1.03 }
                    }
                    whileTap={
                      prefersReducedMotion ? undefined : { scale: 0.97 }
                    }
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-linear-to-r from-red-600 to-red-800 shadow-md shadow-red-600/25 hover:shadow-[0_0_28px_rgba(220,38,38,0.55)] transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    <Mail size={15} />
                    <span>Get in Touch</span>
                  </motion.a>

                  <motion.button
                    type="button"
                    onClick={scrollToTop}
                    aria-label="Scroll back to top"
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={
                      prefersReducedMotion ? undefined : { scale: 0.96 }
                    }
                    className="group/top inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium border border-gray-200 dark:border-gray-700/80 bg-white/75 dark:bg-gray-800/70 text-gray-800 dark:text-gray-200 hover:border-red-500/45 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    <span>Top</span>
                    <ArrowUp
                      size={14}
                      className="transition-transform duration-200 group-hover/top:-translate-y-0.5"
                    />
                  </motion.button>
                </div>
              </div>
            </div>
          </FooterSpotlightCard>

          {/* Right 5-Col Quick Map & Social Cluster */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Section Index Card */}
            <FooterSpotlightCard
              radius={220}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }
              }
              animate={isInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                  <Compass
                    size={14}
                    className="text-red-600 dark:text-red-400"
                  />
                  <span>Navigate Portfolio</span>
                </div>
                <span className="text-[11px] font-mono text-gray-500 dark:text-gray-400">
                  06 Sections
                </span>
              </div>

              <nav aria-label="Footer quick navigation">
                <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                  {QUICK_LINKS.map((item) => (
                    <li key={item.href}>
                      <motion.a
                        href={item.href}
                        whileHover={
                          prefersReducedMotion ? undefined : { x: 2 }
                        }
                        className="group/nav flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white/65 dark:bg-gray-950/35 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-red-500/45 hover:text-red-600 dark:hover:text-red-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span className="font-mono text-[11px] text-red-600/75 dark:text-red-400/75">
                            {item.num}
                          </span>
                          <span className="truncate">{item.label}</span>
                        </span>
                        <ArrowUpRight
                          size={13}
                          className="shrink-0 opacity-60 group-hover/nav:opacity-100 group-hover/nav:translate-x-0.5 group-hover/nav:-translate-y-0.5 transition-all"
                        />
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </nav>
            </FooterSpotlightCard>

            {/* Social Connect Bento Card */}
            <FooterSpotlightCard
              radius={220}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }
              }
              animate={isInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="p-5 sm:p-6 flex-1"
            >
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                  <Sparkles
                    size={14}
                    className="text-red-600 dark:text-red-400"
                  />
                  <span>Connect Online</span>
                </div>
                <span className="text-[11px] font-mono text-gray-500 dark:text-gray-400">
                  Verified Profiles
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map(
                  ({ Icon, label, handle, href, accentClass }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} (${handle})`}
                      whileHover={
                        prefersReducedMotion ? undefined : { y: -2 }
                      }
                      whileTap={
                        prefersReducedMotion ? undefined : { scale: 0.97 }
                      }
                      className={`flex-1 min-w-[145px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border border-gray-200/85 dark:border-gray-800/85 bg-white/70 dark:bg-gray-950/35 text-gray-700 dark:text-gray-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${accentClass}`}
                    >
                      <Icon size={16} className="shrink-0" />
                      <div className="min-w-0">
                        <span className="block text-xs font-semibold leading-tight">
                          {label}
                        </span>
                        <span className="block text-[10px] text-gray-500 dark:text-gray-400 truncate">
                          {handle}
                        </span>
                      </div>
                    </motion.a>
                  ),
                )}
              </div>
            </FooterSpotlightCard>
          </div>
        </div>

        {/* Bottom Colophon Strip */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT_EXPO }}
          className="mt-8 pt-5 border-t border-gray-200/70 dark:border-red-500/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600 dark:text-gray-400"
        >
          <p className="text-center sm:text-left">
            &copy; {CURRENT_YEAR} Mohammad Taffique. Crafted with React,
            Tailwind CSS &amp; Framer Motion.
          </p>

          <p className="inline-flex items-center gap-1.5 font-medium">
            <span>Made with</span>
            <motion.span
              animate={
                prefersReducedMotion ? undefined : { scale: [1, 1.22, 1] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
              }
              className="inline-flex text-red-600 dark:text-red-400"
            >
              <FaHeart size={12} aria-hidden="true" />
            </motion.span>
            <span>by</span>
            <span className="font-semibold text-red-600 dark:text-red-400">
              Taffique
            </span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
