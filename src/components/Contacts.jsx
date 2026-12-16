import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import contactIllustration from '../assets/contact.png';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];
const WEB3FORMS_ACCESS_KEY = '0582e0c3-4d82-4c81-b0be-1a05b2e2b463';

const Contacts = () => {
  const sectionRef = useRef(null);
  const resetTimerRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 'some' });
  const prefersReducedMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    botcheck: '',
  });
  const [status, setStatus] = useState('idle');

  const mouseX = useMotionValue(-260);
  const mouseY = useMotionValue(-260);
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(239, 68, 68, 0.14), transparent 78%)`;

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handlePointerLeave = () => {
    mouseX.set(-260);
    mouseY.set(-260);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === 'error') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (formData.botcheck) return;

    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: 'Portfolio Contact Form',
          subject: `New Portfolio Message from ${formData.name}`,
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '', botcheck: '' });
        if (resetTimerRef.current) {
          clearTimeout(resetTimerRef.current);
        }
        resetTimerRef.current = setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="scroll-mt-12 py-24 pb-28 px-4 sm:px-6 relative overflow-hidden"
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

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Editorial Section Header matching sibling sections */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="text-center max-w-xl mx-auto mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Direct Message
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
            Get In{' '}
            <span className="relative inline-block text-red-600 dark:text-red-400">
              Touch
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
            Have an internship opportunity, project idea, or collaboration in
            mind? Drop a message and I&apos;ll respond promptly.
          </p>
        </motion.div>

        <div className="relative max-w-xl mx-auto">
          {/* Signature Contact Character Peeking Above Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="relative z-0 flex justify-center pointer-events-none select-none -mb-32 sm:-mb-36"
          >
            <div className="relative w-60 sm:w-72 flex justify-center">
              <div
                aria-hidden="true"
                className="absolute top-6 w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-red-400/55 dark:bg-red-500/30 blur-3xl scale-110"
              />
              <img
                src={contactIllustration}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="relative z-10 w-full h-auto drop-shadow-[0_14px_28px_rgba(0,0,0,0.3)] mask-[linear-gradient(to_bottom,black_66%,transparent_95%)]"
              />
            </div>
          </motion.div>

          {/* Glassmorphic Spotlight Contact Form Card */}
          <motion.form
            onSubmit={handleSubmit}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="group relative z-10 overflow-hidden flex flex-col gap-5 rounded-3xl border border-gray-200/85 dark:border-gray-800/90 bg-white/75 dark:bg-gray-900/75 p-6 sm:p-9 backdrop-blur-xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.18)] dark:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75)] w-full"
          >
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: spotlight }}
              />
            )}

            {/* Honeypot anti-spam field */}
            <input
              type="text"
              name="botcheck"
              value={formData.botcheck}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="relative z-10 flex items-center justify-between gap-2 pb-4 border-b border-gray-200/80 dark:border-gray-800/80">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-red-600 dark:text-red-400">
                <Mail size={14} />
                <span>Send a Note</span>
              </span>
              <span className="text-[11px] font-mono text-gray-500 dark:text-gray-400">
                Direct Inbox
              </span>
            </div>

            <div className="relative z-10 space-y-1.5">
              <label
                htmlFor="contact-name"
                className="block text-xs font-mono uppercase tracking-wider text-gray-600 dark:text-gray-400"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Mohammad Taffique"
                autoComplete="name"
                required
                className="w-full px-4 py-3.5 rounded-xl border outline-hidden text-sm sm:text-base transition-colors border-gray-200/90 dark:border-gray-800 bg-white/85 dark:bg-gray-950/60 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-red-500 dark:focus:border-red-400"
              />
            </div>

            <div className="relative z-10 space-y-1.5">
              <label
                htmlFor="contact-email"
                className="block text-xs font-mono uppercase tracking-wider text-gray-600 dark:text-gray-400"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="w-full px-4 py-3.5 rounded-xl border outline-hidden text-sm sm:text-base transition-colors border-gray-200/90 dark:border-gray-800 bg-white/85 dark:bg-gray-950/60 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-red-500 dark:focus:border-red-400"
              />
            </div>

            <div className="relative z-10 space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider text-gray-600 dark:text-gray-400"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                required
                className="w-full px-4 py-3.5 rounded-xl border outline-hidden text-sm sm:text-base transition-colors border-gray-200/90 dark:border-gray-800 bg-white/85 dark:bg-gray-950/60 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-red-500 dark:focus:border-red-400 resize-y min-h-[120px]"
              />
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={
                  prefersReducedMotion || status === 'sending'
                    ? undefined
                    : { scale: 1.02 }
                }
                whileTap={
                  prefersReducedMotion || status === 'sending'
                    ? undefined
                    : { scale: 0.98 }
                }
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold text-sm sm:text-base bg-linear-to-r from-red-600 to-red-800 shadow-lg shadow-red-600/25 hover:shadow-[0_0_30px_rgba(220,38,38,0.55)] disabled:opacity-60 disabled:cursor-not-allowed transition-shadow cursor-pointer w-full sm:w-fit focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : status === 'success' ? (
                  <>
                    <CheckCircle2 size={17} />
                    <span>Sent</span>
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>

              <div aria-live="polite" className="min-h-[24px] flex items-center">
                {status === 'success' && (
                  <p className="text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1.5">
                    <CheckCircle2 size={16} className="shrink-0" />
                    <span>Message sent! Thank you for reaching out.</span>
                  </p>
                )}

                {status === 'error' && (
                  <p className="text-xs sm:text-sm text-red-600 dark:text-red-400 font-medium flex items-center gap-1.5">
                    <AlertCircle size={16} className="shrink-0" />
                    <span>Could not send right now. Please try again.</span>
                  </p>
                )}
              </div>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
