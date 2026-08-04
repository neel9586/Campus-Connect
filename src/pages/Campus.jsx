import React from 'react';
import { motion } from 'framer-motion';
import { FiHome } from 'react-icons/fi';

const Campus = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-left flex flex-col gap-16"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 dark:border-slate-855 pb-8">
        <div className="inline-flex items-center gap-2 text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
          <FiHome className="text-sm" /> Infrastructure Board
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white my-0">
          Campus Facilities
        </h1>
        <p className="max-w-2xl text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed">
          Take a sensory exploration of our digitized libraries, research compute centers, residential hostels, and cultural halls.
        </p>
      </div>

      {/* Playable Video Tour */}
      <div className="w-full max-w-4xl mx-auto rounded-3xl overflow-hidden bg-white dark:bg-navy-cardDark border border-slate-205 dark:border-slate-850 p-6 shadow-md flex flex-col gap-6">
        <div>
          <h2 className="font-serif text-xl font-bold text-navy-dark dark:text-white my-0">
            Visual Campus Tour
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-light mt-1">
            Take an interactive digital stroll around the SSASIT campus.
          </p>
        </div>
        <div className="relative rounded-2xl overflow-hidden aspect-video border border-slate-100 dark:border-slate-800 bg-black shadow-inner">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/_-DtSqFdUXs"
            title="SSASIT Campus Video Tour"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </motion.div>
  );
};

export default Campus;
