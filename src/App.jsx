import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Certificate from './components/Certificate';
import Projects from './components/Projects';
import Contacts from './components/Contacts';
import Footer from './components/Footer';

const App = () => {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('portfolio-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage access restrictions
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <div
      className={
        darkMode
          ? 'bg-linear-to-br from-gray-900 via-[#2e0d10] to-red-900 min-h-screen'
          : 'bg-linear-to-br from-gray-50 to-red-50 min-h-screen'
      }
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:px-4 focus:py-2 focus:rounded-full focus:bg-red-600 focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Certificate />
        <Projects />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
};

export default App;
