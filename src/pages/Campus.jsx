import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiArrowRight } from 'react-icons/fi';
import facilitiesData from '../data/facilities.json';

const Campus = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-left flex flex-col gap-16"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 dark:border-slate-850 pb-8">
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

      {/* Facilities Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {facilitiesData.map((fac) => (
          <motion.div
            key={fac.id}
            variants={cardVariants}
            className="flex flex-col rounded-2xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 hover-scale shadow-md hover:shadow-xl transition-all duration-300 group"
          >
            {/* Facility Image */}
            <div className="relative h-60 overflow-hidden">
              <img
                src={fac.image}
                alt={fac.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            {/* Content info */}
            <div className="p-8 flex flex-col flex-grow gap-4 text-left">
              <h2 className="font-serif text-xl font-bold text-navy-dark dark:text-white group-hover:text-royal-blue dark:group-hover:text-accent-gold transition-colors duration-300 my-0">
                {fac.name}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed flex-grow font-light">
                {fac.description}
              </p>
              <div className="flex justify-between items-center text-xs text-slate-400 font-semibold border-t border-slate-100 dark:border-slate-850 pt-4 mt-2">
                <span>Timings: {fac.timings.split('(')[0].trim()}</span>
              </div>
              <Link
                to={`/campus/${fac.id}`}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-royal-blue dark:text-accent-gold group/btn mt-1 focus:outline-none"
              >
                Inspect Facility <FiArrowRight className="group-hover/btn:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Campus;
