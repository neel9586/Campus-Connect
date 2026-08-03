import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiActivity, FiArrowLeft, FiCalendar, FiMapPin } from 'react-icons/fi';

const Gamon = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="min-h-[80vh] flex items-center justify-center px-6 py-20 relative overflow-hidden bg-slate-50 dark:bg-navy-dark transition-colors duration-300"
    >
      {/* Mesh/Background Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent dark:from-accent-gold/10 z-0 pointer-events-none" />

      <div className="relative z-10 max-w-2xl w-full text-center">
        {/* Animated Icon Container */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
          className="w-20 h-20 rounded-3xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center text-3xl mx-auto mb-8 shadow-inner border border-royal-blue/20 dark:border-accent-gold/20 relative"
        >
          {/* Pulsing Outer Glow */}
          <div className="absolute inset-0 rounded-3xl bg-royal-blue/20 dark:bg-accent-gold/20 animate-ping opacity-75" />
          <FiActivity className="relative z-10 animate-pulse" />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col gap-4"
        >
          <span className="text-royal-blue dark:text-accent-gold font-bold uppercase tracking-widest text-xs">
            Gamon 2K27 • Sports & Gaming Arena
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-navy-dark dark:text-white mt-1 mb-2">
            Registration Starts Soon
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed max-w-lg mx-auto font-light">
            Gear up for the ultimate clash of strategy, reflexes, and athletic excellence. Interactive registration forms and team portal slot reservations will open in the coming days.
          </p>
        </motion.div>

        {/* Info Pill Cards */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto mt-10 mb-12 text-left"
        >
          <div className="p-5 rounded-2xl bg-white dark:bg-navy-cardDark border border-slate-205 dark:border-slate-850 shadow-sm flex items-start gap-4">
            <FiCalendar className="text-royal-blue dark:text-accent-gold text-lg mt-0.5 shrink-0" />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500">Arena Date</span>
              <span className="text-sm font-bold text-navy-dark dark:text-white mt-0.5">Coming Soon</span>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-white dark:bg-navy-cardDark border border-slate-205 dark:border-slate-850 shadow-sm flex items-start gap-4">
            <FiMapPin className="text-royal-blue dark:text-accent-gold text-lg mt-0.5 shrink-0" />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500">Venue Location</span>
              <span className="text-sm font-bold text-navy-dark dark:text-white mt-0.5 leading-snug">
                SHREE SWAMI ATMANAND SARASWATI INSTITUTE OF TECHNOLOGY
              </span>
            </div>
          </div>
        </motion.div>

        {/* Navigation Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3.5 rounded-full border border-slate-350 dark:border-slate-800 text-slate-650 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-navy-cardDark hover:text-navy-dark dark:hover:text-white font-semibold text-sm tracking-wider flex items-center gap-2 transition-all duration-305 focus:outline-none cursor-pointer"
          >
            <FiArrowLeft className="text-base" /> Go Back
          </button>
          <button
            onClick={() => navigate('/contact')}
            className="px-8 py-3.5 rounded-full bg-royal-blue hover:bg-royal-blue-hover dark:bg-accent-gold dark:hover:brightness-110 text-white dark:text-navy-dark font-semibold text-sm tracking-wider shadow-lg hover:scale-102 transition-all duration-300 focus:outline-none cursor-pointer"
          >
            Inquire Details
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Gamon;
