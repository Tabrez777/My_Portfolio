import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Award,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import Adobe from '../assets/Adobe.jpg';
import gdg from '../assets/gdg.jpg';
import ignithon from '../assets/ignithon.jpg';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const CERTIFICATES_DATA = [
  {
    id: 'adobe-hackathon',
    number: '01',
    title: 'Adobe University Hackathon',
    shortTitle: 'Adobe Hackathon',
    subtitle: 'Certificate of Participation',
    issuer: 'Adobe',
    partner: 'Unstop',
    category: 'National Hackathon',
    date: 'Aug 9, 2026',
    shortDate: 'Aug 2026',
    venue: 'KIIT, Bhubaneswar',
    credentialNote: 'QR Verified via Unstop',
    summary:
      'Represented Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar in the Adobe University Hackathon hosted in partnership with Unstop.',
    highlights: ['Problem Solving', 'Product Thinking', 'Rapid Prototyping'],
    image: Adobe,
  },
  {
    id: 'ignithon-2',
    number: '02',
    title: 'IGNITHON 2.0 Hackathon',
    shortTitle: 'IGNITHON 2.0',
    subtitle: '12-Hour Offline Hackathon',
    issuer: 'K-1000 · KIIT KSAC',
    partner: 'KIIT University',
    category: '12-Hr Offline Sprint',
    date: 'Sep 26, 2026',
    shortDate: 'Sep 2026',
    venue: 'KIIT Deemed to be University',
    credentialNote: 'Endorsed by KSAC & K-1000',
    summary:
      'Completed a high-intensity 12-hour offline hackathon organized by K-1000 and KSAC, collaborating under tight deadlines to build working software.',
    highlights: ['12-Hr Offline Build', 'Team Engineering', 'Technical Execution'],
    image: ignithon,
  },
  {
    id: 'gdg-darted-pixels',
    number: '03',
    title: 'Darted Pixels',
    shortTitle: 'Darted Pixels',
    subtitle: 'Certificate of Participation',
    issuer: 'GDG On Campus · KIIT',
    partner: 'Google Developer Groups',
    category: 'Developer Event',
    date: 'Oct 10, 2026',
    shortDate: 'Oct 2026',
    venue: 'KIIT On Campus',
    credentialNote: 'Signed by GDG Faculty & Lead',
    summary:
      'Actively participated in Darted Pixels organized by Google Developer Groups On Campus KIIT, celebrating creativity, innovation, and builder-driven craft.',
    highlights: ['Creative Building', 'Developer Community', 'Innovation'],
    image: gdg,
  },
];

const STACK_POSITIONS = [
  { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 30 },
  { x: 16, y: 12, rotate: 3.5, scale: 0.94, opacity: 0.85, zIndex: 20 },
  { x: -14, y: 22, rotate: -3, scale: 0.88, opacity: 0.6, zIndex: 10 },
];

/**
 * Chronological 2026 milestone scrubber with an animated progress rail.
 */
const TimelineScrubber = ({ certificates, activeIndex, onSelect }) => {
  const prefersReducedMotion = useReducedMotion();
  const progressRatio =
    certificates.length > 1 ? activeIndex / (certificates.length - 1) : 1;

  return (
    <div className="w-full lg:w-auto">
      <div className="relative flex items-center justify-between gap-2 sm:gap-3 p-1.5 rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 backdrop-blur-md">
        {/* Background track connecting timeline nodes */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-8 right-8 top-1/2 -translate-y-1/2 h-0.5 bg-gray-200/80 dark:bg-gray-800 pointer-events-none"
        >
          <motion.div
            className="h-full origin-left bg-linear-to-r from-red-500 to-red-700 rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progressRatio }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 260, damping: 28 }
            }
          />
        </div>

        {certificates.map((cert, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={cert.id}
              type="button"
              onClick={() => onSelect(idx)}
              aria-pressed={isActive}
              className={`relative z-10 flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                isActive
                  ? 'text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="certTimelinePill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 360, damping: 30 }
                  }
                  className="absolute inset-0 rounded-xl bg-linear-to-r from-red-600 to-red-800 shadow-md shadow-red-600/25"
                />
              )}
              <span className="relative z-10 font-mono text-[11px] tabular-nums opacity-80">
                {cert.number}
              </span>
              <span className="relative z-10 whitespace-nowrap">
                {cert.shortDate}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Single 3D layered card inside the interactive certificate deck.
 */
const DeckCard = ({
  cert,
  offset,
  isInView,
  onSelect,
  onCycleNext,
  onCyclePrev,
  onInspect,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isFront = offset === 0;
  const slot = STACK_POSITIONS[offset] || STACK_POSITIONS[2];
  const isDraggingRef = useRef(false);
  const dragResetTimerRef = useRef(null);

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

  const specularGradient = useMotionTemplate`radial-gradient(320px circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.28), rgba(239, 68, 68, 0.08) 45%, transparent 75%)`;

  useEffect(() => {
    return () => {
      if (dragResetTimerRef.current) {
        clearTimeout(dragResetTimerRef.current);
      }
    };
  }, []);

  const handlePointerMove = (event) => {
    if (!isFront || prefersReducedMotion) return;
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

  const handleCardClick = () => {
    if (isDraggingRef.current) return;
    if (isFront) {
      onInspect(cert);
    } else {
      onSelect();
    }
  };

  return (
    <motion.div
      style={{
        zIndex: slot.zIndex,
        transformPerspective: 1200,
        rotateX: isFront && !prefersReducedMotion ? rotateX : 0,
        rotateY: isFront && !prefersReducedMotion ? rotateY : 0,
      }}
      initial={
        prefersReducedMotion
          ? { opacity: slot.opacity }
          : { opacity: 0, y: 36, scale: 0.9 }
      }
      animate={
        isInView
          ? {
              x: slot.x,
              y: slot.y,
              rotate: slot.rotate,
              scale: slot.scale,
              opacity: slot.opacity,
            }
          : prefersReducedMotion
            ? { opacity: slot.opacity }
            : { opacity: 0, y: 36, scale: 0.9 }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0.15 }
          : {
              type: 'spring',
              stiffness: 260,
              damping: 26,
            }
      }
      drag={isFront && !prefersReducedMotion ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.42}
      onDragStart={() => {
        if (dragResetTimerRef.current) {
          clearTimeout(dragResetTimerRef.current);
        }
        isDraggingRef.current = true;
      }}
      onDragEnd={(_, info) => {
        const swipedLeft = info.offset.x < -65 || info.velocity.x < -360;
        const swipedRight = info.offset.x > 65 || info.velocity.x > 360;
        if (swipedLeft) {
          onCycleNext();
        } else if (swipedRight) {
          onCyclePrev();
        }
        dragResetTimerRef.current = setTimeout(() => {
          isDraggingRef.current = false;
        }, 120);
      }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : isFront
            ? { y: slot.y - 4 }
            : { y: slot.y - 8, scale: slot.scale + 0.015 }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      aria-label={
        isFront
          ? `Inspect ${cert.title} certificate in full screen`
          : `Bring ${cert.title} certificate to front`
      }
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          handleCardClick();
        }
      }}
      className={`group absolute inset-0 ${
        isFront ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
      } rounded-3xl p-2.5 sm:p-3.5 border transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
        isFront
          ? 'border-gray-200/90 dark:border-red-500/30 bg-white/85 dark:bg-gray-900/80 backdrop-blur-md shadow-[0_24px_55px_-15px_rgba(220,38,38,0.28),0_12px_28px_-10px_rgba(0,0,0,0.22)] dark:shadow-[0_28px_65px_-15px_rgba(220,38,38,0.42),0_18px_36px_-10px_rgba(0,0,0,0.75)]'
          : 'border-gray-200/70 dark:border-gray-800/90 bg-white/60 dark:bg-gray-900/65 backdrop-blur-sm shadow-xl'
      }`}
    >
      {/* A4 Landscape Certificate Frame (1.415:1 preserves seals, QR codes & signatures) */}
      <div className="relative w-full aspect-[1.415/1] rounded-2xl overflow-hidden border border-gray-200/80 dark:border-white/10 bg-white select-none">
        <img
          src={cert.image}
          alt={`${cert.title} certificate issued by ${cert.issuer}`}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover"
        />

        {/* Dynamic holographic specular sheen on front card */}
        {isFront && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"
            style={{ background: specularGradient }}
          />
        )}

        {/* Top-left floating verification badge */}
        <div
          className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md border transition-opacity duration-300 ${
            isFront
              ? 'opacity-100 bg-gray-950/75 text-white border-white/15'
              : 'opacity-0'
          }`}
        >
          <ShieldCheck size={13} className="text-red-400" />
          <span>{cert.shortDate}</span>
        </div>

        {/* Bottom-right floating inspect prompt */}
        {isFront && (
          <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-gray-950/80 text-white border border-white/15 backdrop-blur-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 shadow-lg">
            <Maximize2 size={13} className="text-red-400" />
            <span>Inspect</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

/**
 * Museum-style editorial credential dossier displaying verified certificate telemetry.
 */
const CredentialDossier = ({
  cert,
  activeIndex,
  totalCount,
  onPrev,
  onNext,
  onInspect,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative rounded-3xl border border-gray-200/80 dark:border-gray-800/90 bg-white/65 dark:bg-gray-900/55 backdrop-blur-md p-6 sm:p-8 shadow-xl shadow-black/5 dark:shadow-black/35 overflow-hidden flex flex-col justify-between h-full">
      {/* Subtle decorative crimson glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-red-500/10 blur-3xl"
      />

      <div className="relative z-10">
        {/* Top bar: oversized index & category badge */}
        <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-gray-200/80 dark:border-gray-800/80">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-600 dark:text-red-300 mb-3">
              <Sparkles size={13} />
              <span>{cert.category}</span>
            </div>
            <p className="text-xs font-mono uppercase tracking-widest text-gray-500 dark:text-gray-400">
              {cert.subtitle}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.span
              key={cert.number}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="text-4xl sm:text-5xl font-black tracking-tighter tabular-nums text-red-600/20 dark:text-red-400/25 select-none leading-none"
            >
              {cert.number}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Animated Dossier Body */}
        <AnimatePresence mode="wait">
          <motion.div
            key={cert.id}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 14, filter: 'blur(4px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -14, filter: 'blur(4px)' }
            }
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-3">
              {cert.title}
            </h3>

            <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300 mb-6">
              {cert.summary}
            </p>

            {/* Telemetry Metadata Grid */}
            <dl className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white/60 dark:bg-gray-950/35">
                <dt className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
                  <Building2 size={12} className="text-red-500 dark:text-red-400" />
                  Issuer
                </dt>
                <dd className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white truncate">
                  {cert.issuer}
                </dd>
              </div>

              <div className="p-3 rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white/60 dark:bg-gray-950/35">
                <dt className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
                  <Calendar size={12} className="text-red-500 dark:text-red-400" />
                  Issued
                </dt>
                <dd className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white tabular-nums">
                  {cert.date}
                </dd>
              </div>

              <div className="p-3 rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white/60 dark:bg-gray-950/35">
                <dt className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
                  <MapPin size={12} className="text-red-500 dark:text-red-400" />
                  Venue
                </dt>
                <dd className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white truncate">
                  {cert.venue}
                </dd>
              </div>

              <div className="p-3 rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white/60 dark:bg-gray-950/35">
                <dt className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
                  <Award size={12} className="text-red-500 dark:text-red-400" />
                  Verification
                </dt>
                <dd className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white truncate">
                  {cert.credentialNote}
                </dd>
              </div>
            </dl>

            {/* Staggered Highlight Chips */}
            <div className="flex flex-wrap gap-2 mb-6">
              {cert.highlights.map((tag, idx) => (
                <motion.span
                  key={tag}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.92, y: 6 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: prefersReducedMotion ? 0 : idx * 0.05,
                  }}
                  className="text-xs font-medium px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-300"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Action Bar: Fullscreen Inspect CTA + Deck Stepper */}
      <div className="relative z-10 pt-5 border-t border-gray-200/80 dark:border-gray-800/80 flex flex-wrap items-center justify-between gap-3">
        <motion.button
          type="button"
          onClick={() => onInspect(cert)}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-linear-to-r from-red-600 to-red-800 shadow-md shadow-red-600/25 hover:shadow-[0_0_28px_rgba(220,38,38,0.55)] transition-shadow cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          <Maximize2 size={15} />
          <span>Inspect Certificate</span>
        </motion.button>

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
            aria-label="Previous certificate"
            className="w-9 h-9 rounded-full flex items-center justify-center border border-gray-200 dark:border-gray-700/80 bg-white/75 dark:bg-gray-800/75 text-gray-700 dark:text-gray-300 hover:border-red-500/40 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <ChevronLeft size={17} />
          </motion.button>
          <motion.button
            type="button"
            onClick={onNext}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
            aria-label="Next certificate"
            className="w-9 h-9 rounded-full flex items-center justify-center border border-gray-200 dark:border-gray-700/80 bg-white/75 dark:bg-gray-800/75 text-gray-700 dark:text-gray-300 hover:border-red-500/40 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <ChevronRight size={17} />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

/**
 * Full-resolution lightbox modal for inspecting certificate text, seals, and QR codes.
 */
const CertificateLightbox = ({ cert, onClose, onPrev, onNext }) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!cert) return undefined;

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
  }, [cert, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${cert.title} full resolution certificate`}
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
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-red-400 uppercase tracking-wider">
                  <span>{cert.number}</span>
                  <span>·</span>
                  <span>{cert.issuer}</span>
                  <span>·</span>
                  <span>{cert.date}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                  {cert.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous certificate"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/5 text-gray-200 hover:bg-red-600/30 hover:border-red-400/50 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next certificate"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/5 text-gray-200 hover:bg-red-600/30 hover:border-red-400/50 transition-colors cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/10 text-white hover:bg-red-600 hover:border-red-500 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Full A4 Certificate Surface */}
            <div className="relative w-full max-w-[min(100%,calc(70vh*1.415))] aspect-[1.415/1] mx-auto rounded-2xl overflow-hidden bg-white border border-white/10">
              <img
                src={cert.image}
                alt={`${cert.title} full certificate`}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400">
              <span>{cert.venue}</span>
              <span className="font-mono">Use ← / → keys to switch · Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Certificate = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 'some' });
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [inspectedCertId, setInspectedCertId] = useState(null);

  const activeCert = CERTIFICATES_DATA[activeIndex];
  const inspectedCert =
    CERTIFICATES_DATA.find((item) => item.id === inspectedCertId) || null;

  const handleStep = useCallback(
    (delta) => {
      const nextIndex =
        (activeIndex + delta + CERTIFICATES_DATA.length) %
        CERTIFICATES_DATA.length;
      setActiveIndex(nextIndex);
      if (inspectedCertId) {
        setInspectedCertId(CERTIFICATES_DATA[nextIndex].id);
      }
    },
    [activeIndex, inspectedCertId],
  );

  const handleSelectIndex = useCallback((idx) => {
    setActiveIndex(idx);
  }, []);

  return (
    <section
      id="certificate"
      ref={sectionRef}
      className="min-h-screen flex items-center py-24 px-4 sm:px-6 overflow-hidden relative"
    >
      {/* Matching ambient crimson background glow matching sibling sections */}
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

      <LayoutGroup id="certificate-exhibition">
        <div className="max-w-6xl mx-auto w-full relative z-10">
          {/* Editorial Masthead + Chronological Milestone Rail */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-gray-200/70 dark:border-red-500/15"
          >
            <div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-sm font-medium dark:text-gray-300 text-gray-700">
                  Verified Milestones
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900 tracking-tight">
                Earned{' '}
                <span className="relative inline-block text-red-600 dark:text-red-400">
                  Certificates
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
                Hackathons and campus developer milestones — drag the credential
                deck, follow the 2026 timeline, or click any frame to inspect.
              </p>
            </div>

            <TimelineScrubber
              certificates={CERTIFICATES_DATA}
              activeIndex={activeIndex}
              onSelect={handleSelectIndex}
            />
          </motion.div>

          {/* Centerpiece: 3D Interactive Certificate Deck + Editorial Dossier */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left / Dominant 3D Interactive Stack */}
            <div className="lg:col-span-7 px-5 sm:px-8 pt-3 pb-8">
              <div className="relative w-full">
                {/* Invisible A4 aspect sizer so all 3 deck cards remain cleanly positioned */}
                <div
                  aria-hidden="true"
                  className="w-full p-2.5 sm:p-3.5 border border-transparent invisible pointer-events-none"
                >
                  <div className="w-full aspect-[1.415/1]" />
                </div>

                {CERTIFICATES_DATA.map((cert, idx) => {
                  const offset =
                    (idx - activeIndex + CERTIFICATES_DATA.length) %
                    CERTIFICATES_DATA.length;

                  return (
                    <DeckCard
                      key={cert.id}
                      cert={cert}
                      offset={offset}
                      isInView={isInView}
                      onSelect={() => handleSelectIndex(idx)}
                      onCycleNext={() => handleStep(1)}
                      onCyclePrev={() => handleStep(-1)}
                      onInspect={(selected) => setInspectedCertId(selected.id)}
                    />
                  );
                })}
              </div>

              <p className="mt-8 text-center text-xs text-gray-500 dark:text-gray-400">
                Swipe or drag the front card to cycle · Click to zoom in
              </p>
            </div>

            {/* Right / Museum Verification Plaque */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }
              }
              animate={isInView ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5 h-full"
            >
              <CredentialDossier
                cert={activeCert}
                activeIndex={activeIndex}
                totalCount={CERTIFICATES_DATA.length}
                onPrev={() => handleStep(-1)}
                onNext={() => handleStep(1)}
                onInspect={(selected) => setInspectedCertId(selected.id)}
              />
            </motion.div>
          </div>

          {/* Bottom Interactive Index Strip (Replaces Generic Card Grid) */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5"
          >
            {CERTIFICATES_DATA.map((cert, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <motion.button
                  key={cert.id}
                  type="button"
                  onClick={() => handleSelectIndex(idx)}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                  aria-pressed={isSelected}
                  className={`group relative flex items-center gap-3.5 p-3.5 rounded-2xl border text-left backdrop-blur-md transition-colors duration-300 cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                    isSelected
                      ? 'border-red-500/60 dark:border-red-400/60 bg-white/80 dark:bg-gray-900/75 shadow-[0_12px_30px_-12px_rgba(220,38,38,0.3)]'
                      : 'border-gray-200/80 dark:border-gray-800/90 bg-white/50 dark:bg-gray-900/45 hover:border-red-500/40'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="certIndexIndicator"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-linear-to-r from-red-500 via-red-400 to-red-600"
                    />
                  )}

                  <div className="w-16 aspect-[1.415/1] rounded-lg overflow-hidden border border-gray-200/80 dark:border-gray-700/80 bg-white shrink-0">
                    <img
                      src={cert.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-[11px] font-mono font-semibold text-red-600 dark:text-red-400">
                        {cert.number} · {cert.shortDate}
                      </span>
                    </div>
                    <span className="block text-sm font-bold text-gray-900 dark:text-white truncate group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                      {cert.shortTitle}
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {cert.issuer}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </LayoutGroup>

      {/* High-Resolution Certificate Lightbox */}
      <CertificateLightbox
        cert={inspectedCert}
        onClose={() => setInspectedCertId(null)}
        onPrev={() => handleStep(-1)}
        onNext={() => handleStep(1)}
      />
    </section>
  );
};

export default Certificate;
