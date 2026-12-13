import React, { useEffect, useRef } from 'react';
import project1 from '../assets/project1.png';
import { ChevronFirst, ChevronLast, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projectsData = [
  {
    id: 1,
    image: project1,
    title: 'Tez Music App',
    desc: 'A free Tilawat, Naats, Qawwali playing website',
    tags: ['React Js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 2,
    image: project1,
    title: 'Tez Music App',
    desc: 'A free Tilawat, Naats, Qawwali playing website',
    tags: ['React Js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 3,
    image: project1,
    title: 'Tez Music App',
    desc: 'A free Tilawat, Naats, Qawwali playing website',
    tags: ['React Js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 4,
    image: project1,
    title: 'Tez Music App',
    desc: 'A free Tilawat, Naats, Qawwali playing website',
    tags: ['React Js', 'Tailwind CSS', 'Framer Motion'],
  },
];

const Projects = () => {
  const scrollRef = useRef(null);
  const scrollTimeoutRef = useRef(null);

  const infiniteProjects = [...projectsData, ...projectsData, ...projectsData];

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || container.children.length <= projectsData.length) return;
    const firstItem = container.children[0];
    const secondSetFirstItem = container.children[projectsData.length];
    if (firstItem && secondSetFirstItem) {
      container.scrollLeft = secondSetFirstItem.offsetLeft - firstItem.offsetLeft;
    }

    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  const handleScroll = (direction) => {
    const container = scrollRef.current;
    if (!container || container.children.length <= projectsData.length) return;

    const firstItem = container.children[0];
    const secondSetFirstItem = container.children[projectsData.length];
    const setWidth = secondSetFirstItem.offsetLeft - firstItem.offsetLeft;
    if (setWidth <= 0) return;

    const style = window.getComputedStyle(container);
    const paddingX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    const gap = parseFloat(style.columnGap) || 24;
    const pageStep = container.clientWidth - paddingX + gap;

    if (direction === 'left' && container.scrollLeft < pageStep) {
      container.scrollLeft += setWidth;
    } else if (
      direction === 'right' &&
      container.scrollLeft + pageStep >= setWidth * 2
    ) {
      container.scrollLeft -= setWidth;
    }

    container.scrollBy({
      left: direction === 'left' ? -pageStep : pageStep,
      behavior: 'smooth',
    });

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    scrollTimeoutRef.current = setTimeout(() => {
      const current = scrollRef.current;
      if (!current) return;
      if (current.scrollLeft >= setWidth * 2) {
        current.scrollLeft -= setWidth;
      } else if (current.scrollLeft < setWidth) {
        current.scrollLeft += setWidth;
      }
    }, 450);
  };

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center py-20 pb-28 px-4 sm:px-6 overflow-hidden relative"
    >
      {/* Subtle Background Glow matching Skills & Certificate */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div
          className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-6"
          data-aos="fade-up"
        >
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-sm font-medium dark:text-gray-300 text-gray-700">
                Portfolio
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900">
              My <span className="text-red-600 dark:text-red-400">Projects</span>
            </h2>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              aria-label="Scroll projects left"
              className="w-12 h-12 rounded-full flex items-center justify-center border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm dark:text-gray-300 text-gray-700 transition-all duration-300 hover:scale-110 hover:border-red-500/40 hover:text-red-600 dark:hover:text-red-400 hover:shadow-[0_0_25px_rgba(220,38,38,0.25)] cursor-pointer"
            >
              <ChevronFirst size={20} />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              aria-label="Scroll projects right"
              className="w-12 h-12 rounded-full flex items-center justify-center border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm dark:text-gray-300 text-gray-700 transition-all duration-300 hover:scale-110 hover:border-red-500/40 hover:text-red-600 dark:hover:text-red-400 hover:shadow-[0_0_25px_rgba(220,38,38,0.25)] cursor-pointer"
            >
              <ChevronLast size={20} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          data-aos="fade-up"
          className="flex gap-6 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-8 -my-8 px-4 -mx-4 scroll-px-4"
        >
          {infiniteProjects.map((project, index) => (
            <div
              key={`${project.id}-${index}`}
              className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start group p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-red-500/40 dark:hover:border-red-500/40 hover:shadow-[0_20px_40px_-12px_rgba(220,38,38,0.25),0_10px_20px_-8px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_45px_-12px_rgba(220,38,38,0.4),0_12px_24px_-8px_rgba(0,0,0,0.55)] flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full aspect-video mb-5 rounded-xl overflow-hidden border border-gray-200/80 dark:border-gray-800 bg-black/5 dark:bg-white/5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <h3 className="text-xl font-bold mb-2 dark:text-white text-gray-900 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed mb-5 dark:text-gray-300 text-gray-600 line-clamp-2">
                  {project.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs font-medium px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className='flex items-center gap-4 pt-2 border-t dark:border-zinc-800/80 border-gray-100'>
                <a href="#"
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1.5 text-xs font-medium transition-colors duration-300 dark:text-gray-400 text-gray-600 dark:hover:text-white hover:text-black'>
                    <FaGithub size={14}/> Code
                </a>
                <a href="#"
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1.5 text-xs font-medium transition-colors duration-300 dark:text-gray-400 text-gray-600 dark:hover:text-white hover:text-black'>
                    <ExternalLink size={14}/> Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;