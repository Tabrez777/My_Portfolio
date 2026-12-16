import { Moon, Sun } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import {
  FaCertificate,
  FaCode,
  FaEnvelope,
  FaHome,
  FaProjectDiagram,
  FaUser,
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { name: 'Home', link: '#home', id: 'home', icon: FaHome },
  { name: 'About', link: '#about', id: 'about', icon: FaUser },
  { name: 'Skills', link: '#skills', id: 'skills', icon: FaCode },
  { name: 'Certificate', link: '#certificate', id: 'certificate', icon: FaCertificate },
  { name: 'Projects', link: '#projects', id: 'projects', icon: FaProjectDiagram },
  { name: 'Contact', link: '#contact', id: 'contact', icon: FaEnvelope },
];

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [activeTab, setActiveTab] = useState('Home');
  const isManualScrolling = useRef(false);
  const scrollTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (isManualScrolling.current) return;

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (nearBottom) {
        setActiveTab((prev) =>
          prev === NAV_ITEMS[NAV_ITEMS.length - 1].name
            ? prev
            : NAV_ITEMS[NAV_ITEMS.length - 1].name,
        );
        return;
      }

      const offset = window.innerHeight * 0.35;
      let current = NAV_ITEMS[0].name;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = item.name;
        }
      }

      setActiveTab((prev) => (prev === current ? prev : current));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout.current);
    };
  }, []);

  const handleNavClick = (item) => {
    setActiveTab(item.name);
    isManualScrolling.current = true;
    clearTimeout(scrollTimeout.current);

    scrollTimeout.current = setTimeout(() => {
      isManualScrolling.current = false;
    }, 900);
  };

  return (
    <div className="fixed z-50 bottom-0 left-0 right-0 flex justify-center pointer-events-none">
      <motion.nav
        aria-label="Primary navigation"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="pointer-events-auto relative w-[95%] max-w-4xl mb-4"
      >
        <div className="relative bg-linear-to-r from-red-600 to-red-800 backdrop-blur-xl rounded-2xl border shadow-2xl border-white/20 px-2 sm:px-3 py-2">
          <div className="absolute -top-5 right-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-gray-900 dark:bg-gray-100 border border-white/25 dark:border-gray-300 shadow-lg transition-colors backdrop-blur-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              aria-label={
                darkMode ? 'Switch to light mode' : 'Switch to dark mode'
              }
            >
              {darkMode ? (
                <Sun className="w-4 lg:w-5 h-4 lg:h-5 text-black" />
              ) : (
                <Moon className="w-4 lg:w-5 h-4 lg:h-5 text-white" />
              )}
            </motion.button>
          </div>

          <div className="flex items-center justify-around gap-0.5 sm:gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.name;

              return (
                <motion.a
                  key={item.name}
                  href={item.link}
                  onClick={() => handleNavClick(item)}
                  aria-current={isActive ? 'location' : undefined}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  className="flex flex-col items-center gap-0.5 py-1.5 px-1 sm:px-2 relative group flex-1 min-w-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-1 bg-white rounded-full"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  <Icon
                    className={`w-4 h-4 sm:w-5 sm:h-5 transition-all duration-300 ${
                      isActive
                        ? 'text-white'
                        : 'text-white/70 group-hover:text-white'
                    }`}
                  />
                  <span
                    className={`text-[10px] sm:text-[11px] truncate max-w-full transition-all duration-300 ${
                      isActive
                        ? 'text-white font-medium'
                        : 'text-white/70 group-hover:text-white'
                    }`}
                  >
                    {item.name}
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </motion.nav>
    </div>
  );
};

export default Navbar;
