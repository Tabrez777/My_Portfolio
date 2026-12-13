import React from 'react';
import { ExternalLink } from 'lucide-react';
import Adobe from '../assets/Adobe.png';
import gdg from '../assets/gdg.jpg';
import ignithon from '../assets/ignithon.jpg';

const Certificate = () => {
  const certificates = [
    {
      id: 1,
      title: 'Frontend Development',
      issuer: 'Meta',
      date: '2026',
      image: gdg,
      credential: '#',
    },
    {
      id: 2,
      title: 'Frontend Development',
      issuer: 'Adobe',
      date: '2026',
      image: Adobe,
      credential: '#',
    },
    {
      id: 3,
      title: 'Frontend Development',
      issuer: 'Government',
      date: '2026',
      image: ignithon,
      credential: '#',
    },
  ];

  return (
    <section
      id="certificate"
      className="min-h-screen flex items-center py-20 px-4 sm:px-6 overflow-hidden relative"
    >
      {/* Subtle Background Glow matching Skills & About */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-sm font-medium dark:text-gray-300 text-gray-700">
              Achievements
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900">
            My <span className="text-red-600 dark:text-red-400">Certificates</span>
          </h2>
        </div>

        {/* Classic Horizontal Scrollable Row */}
        <div
          data-aos="fade-up"
          className="flex gap-6 overflow-x-auto pb-6 scroll-smooth snap-x snap-mandatory scrollbar-none"
        >
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="group snap-start shrink-0 w-[280px] sm:w-[320px] md:w-[350px] p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm transition-all duration-300 hover:border-red-500/40 hover:shadow-lg flex flex-col justify-between"
            >
              {/* Certificate Preview Image */}
              <div>
                <div className="relative w-full h-44 mb-5 rounded-xl overflow-hidden border border-gray-200/80 dark:border-gray-800 bg-black/5 dark:bg-white/5">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Issuer & Date */}
                <span className="text-xs font-semibold uppercase tracking-wider text-red-600 dark:text-red-400">
                  {cert.issuer} · {cert.date}
                </span>

                {/* Title */}
                <h3 className="text-xl font-bold mt-1 mb-4 dark:text-white text-gray-900">
                  {cert.title}
                </h3>
              </div>

              
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificate;