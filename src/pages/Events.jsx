import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar, FiSearch, FiGrid, FiList, FiMapPin, FiClock, FiChevronRight, FiInfo } from 'react-icons/fi';
import eventsData from '../data/events.json';

const Events = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'timeline'

  // Categories
  const categories = ['all', 'Academic', 'Technical', 'Cultural', 'Sports'];

  // Filter events
  const filteredEvents = eventsData.filter((ev) => {
    const matchesSearch =
      ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCat = selectedCat === 'all' || ev.category === selectedCat;

    return matchesSearch && matchesCat;
  });

  // Sort events chronologically for the timeline view
  const sortedEvents = [...filteredEvents].sort((a, b) => new Date(a.date) - new Date(b.date));

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCat('all');
  };

  const formatDate = (dateStr) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-left flex flex-col gap-12"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 dark:border-slate-855 pb-8">
        <div className="inline-flex items-center gap-2 text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
          <FiCalendar className="text-sm" /> Campus Calendar
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white my-0">
          Campus Events
        </h1>
        <p className="max-w-2xl text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed">
          Stay connected with upcoming symposia, research workshops, cultural carnivals, and track championships.
        </p>
      </div>

      {/* Control Panel: Search, Category, View Selector */}
      <div className="p-6 md:p-8 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 shadow-md flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        
        {/* Left Side: Search & Categories */}
        <div className="flex flex-col lg:flex-row items-center gap-4 w-full xl:w-auto">
          {/* Search */}
          <div className="relative w-full lg:w-80">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
            <input
              type="text"
              placeholder="Search events title or venue..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-3 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-navy-light text-navy-dark dark:text-white focus:outline-none focus:border-royal-blue dark:focus:border-accent-gold transition-colors duration-300 font-sans text-sm"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 w-full lg:w-auto mt-2 lg:mt-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-royal-blue dark:bg-accent-gold text-white dark:text-navy-dark shadow-md'
                    : 'border border-slate-200 dark:border-slate-805 text-slate-500 dark:text-slate-400 hover:border-royal-blue dark:hover:border-accent-gold'
                }`}
              >
                {cat === 'all' ? 'All Classes' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: View Mode Toggle */}
        <div className="flex items-center gap-3 shrink-0 self-end xl:self-auto border-t xl:border-t-0 border-slate-100 dark:border-slate-850 pt-4 xl:pt-0 w-full xl:w-auto justify-end">
          <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">
            Layout View:
          </span>
          <div className="flex rounded-full border border-slate-200 dark:border-slate-800 p-1 bg-slate-50 dark:bg-navy-light">
            <button
              onClick={() => setViewMode('cards')}
              className={`p-2 rounded-full cursor-pointer transition-colors duration-300 ${
                viewMode === 'cards'
                  ? 'bg-royal-blue dark:bg-accent-gold text-white dark:text-navy-dark'
                  : 'text-slate-400'
              }`}
              aria-label="Grid Card View"
            >
              <FiGrid className="text-base" />
            </button>
            <button
              onClick={() => setViewMode('timeline')}
              className={`p-2 rounded-full cursor-pointer transition-colors duration-300 ${
                viewMode === 'timeline'
                  ? 'bg-royal-blue dark:bg-accent-gold text-white dark:text-navy-dark'
                  : 'text-slate-400'
              }`}
              aria-label="Timeline Chronology"
            >
              <FiList className="text-base" />
            </button>
          </div>
        </div>

      </div>

      {/* Events Board display */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          {filteredEvents.length > 0 ? (
            viewMode === 'cards' ? (
              // GRID CARD VIEW
              <motion.div
                key="grid-cards"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {filteredEvents.map((ev) => (
                  <motion.div
                    key={ev.id}
                    className="flex flex-col md:flex-row rounded-3xl overflow-hidden bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 hover-scale shadow-md hover:shadow-xl transition-all duration-300 group"
                  >
                    {/* Event Banner */}
                    <div className="w-full md:w-2/5 h-56 md:h-auto overflow-hidden relative shrink-0">
                      <img
                        src={ev.banner}
                        alt={ev.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-4 left-4 px-3 py-1.5 rounded-xl border border-white/20 bg-black/60 backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-widest">
                        {ev.category}
                      </span>
                    </div>

                    {/* Event Info */}
                    <div className="w-full md:w-3/5 p-8 flex flex-col justify-between gap-6 text-left">
                      <div className="flex flex-col gap-3">
                        <span className="text-[11px] font-bold text-royal-blue dark:text-accent-gold uppercase tracking-widest flex items-center gap-1.5">
                          <FiCalendar /> {formatDate(ev.date)}
                        </span>
                        
                        <h3 className="font-serif text-lg md:text-xl font-bold text-navy-dark dark:text-white leading-snug group-hover:text-royal-blue dark:group-hover:text-accent-gold transition-colors duration-300 my-0">
                          {ev.title}
                        </h3>
                        
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm font-light">
                          {ev.shortDescription}
                        </p>
                      </div>

                      {/* Coordinates details */}
                      <div className="border-t border-slate-100 dark:border-slate-850 pt-4 flex flex-col gap-2 text-xs text-slate-400 font-medium">
                        <span className="flex items-center gap-2">
                          <FiMapPin className="shrink-0 text-slate-500" /> {ev.location}
                        </span>
                        <span className="flex items-center gap-2">
                          <FiClock className="shrink-0 text-slate-500" /> {ev.time}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              // TIMELINE CHRONOLOGICAL VIEW
              <motion.div
                key="timeline-mode"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="relative border-l border-slate-205 dark:border-slate-800 ml-4 md:ml-12 pl-8 md:pl-16 py-6 flex flex-col gap-12"
              >
                {sortedEvents.map((ev, idx) => (
                  <motion.div
                    key={ev.id}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="relative flex flex-col lg:flex-row lg:items-center gap-6 group"
                  >
                    {/* Node Dot */}
                    <div className="absolute -left-[41px] md:-left-[73px] top-2.5 w-6 h-6 rounded-full bg-white dark:bg-navy-dark border-2 border-royal-blue dark:border-accent-gold flex items-center justify-center shadow-md group-hover:scale-115 transition-transform duration-300">
                      <span className="w-2 h-2 rounded-full bg-royal-blue dark:bg-accent-gold" />
                    </div>

                    {/* Timeline Date Header */}
                    <div className="min-w-[140px] text-left">
                      <span className="text-xs uppercase font-bold tracking-widest text-slate-400 dark:text-slate-500">
                        {ev.category}
                      </span>
                      <h4 className="text-sm font-extrabold text-royal-blue dark:text-accent-gold mt-1">
                        {formatDate(ev.date).split(',')[0]}
                      </h4>
                      <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                        {formatDate(ev.date).split(',')[1]?.trim()}
                      </p>
                    </div>

                    {/* Timeline Card */}
                    <div className="flex-grow p-6 md:p-8 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 shadow-sm group-hover:shadow-md hover:border-slate-350 dark:hover:border-slate-700 transition-all duration-300 flex flex-col md:flex-row gap-6 items-center text-left">
                      <img
                        src={ev.banner}
                        alt={ev.title}
                        className="w-24 h-24 rounded-2xl object-cover shrink-0 border border-slate-100 dark:border-slate-800"
                      />
                      
                      <div className="flex-grow flex flex-col gap-2">
                        <h3 className="text-base font-bold text-navy-dark dark:text-white my-0 leading-snug group-hover:text-royal-blue dark:group-hover:text-accent-gold transition-colors duration-250">
                          {ev.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed font-light">
                          {ev.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-xs text-slate-400 font-medium mt-1">
                          <span className="flex items-center gap-1.5">
                            <FiMapPin className="text-slate-500" /> {ev.location}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <FiClock className="text-slate-500" /> {ev.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )
          ) : (
            // NO EVENT DATA COMPILATION
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-20 flex flex-col items-center justify-center text-center gap-6 rounded-3xl bg-slate-50 dark:bg-navy-cardDark/40 border border-slate-200 dark:border-slate-850"
            >
              <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center text-xl">
                <FiInfo />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-navy-dark dark:text-white">
                  No Events Synced
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs leading-relaxed">
                  No upcoming or previous calendar milestones match "{searchQuery}" under the selected category.
                </p>
              </div>
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-full bg-royal-blue dark:bg-accent-gold text-white dark:text-navy-dark font-semibold text-xs uppercase tracking-wider cursor-pointer"
              >
                Reset Search Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Events;
