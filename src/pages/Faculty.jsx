import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiMail, FiBookOpen, FiUser, FiInfo } from 'react-icons/fi';
import facultyData from '../data/faculty.json';
import departmentsData from '../data/departments.json';

const Faculty = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');

  // Map department IDs for easy lookup
  const deptMap = departmentsData.reduce((acc, dept) => {
    acc[dept.id] = dept.name;
    return acc;
  }, {});

  // Filters
  const filteredFaculty = facultyData.filter((fac) => {
    const matchesSearch =
      fac.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept = selectedDept === 'all' || fac.department === selectedDept;

    return matchesSearch && matchesDept;
  });

  const handleReset = () => {
    setSearchQuery('');
    setSelectedDept('all');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-left flex flex-col gap-12"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 dark:border-slate-850 pb-8">
        <div className="inline-flex items-center gap-2 text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
          <FiUser className="text-sm" /> Directory Archive
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white my-0">
          Faculty Registry
        </h1>
        <p className="max-w-2xl text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed">
          Browse through the records of our distinguished academic faculty, checking research focuses and credentials.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="p-6 md:p-8 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 shadow-md flex flex-col md:flex-row items-center gap-6 justify-between">
        
        {/* Search Input */}
        <div className="relative w-full md:w-1/2">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
          <input
            type="text"
            placeholder="Search by name, credential, or specialty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-6 py-3 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-navy-light text-navy-dark dark:text-white placeholder-slate-400 focus:outline-none focus:border-royal-blue dark:focus:border-accent-gold transition-colors duration-300 font-sans text-sm"
          />
        </div>

        {/* Department Filter */}
        <div className="w-full md:w-auto flex flex-wrap gap-2 justify-end">
          <button
            onClick={() => setSelectedDept('all')}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              selectedDept === 'all'
                ? 'bg-royal-blue dark:bg-accent-gold text-white dark:text-navy-dark shadow-md'
                : 'border border-slate-200 dark:border-slate-805 text-slate-500 dark:text-slate-400 hover:border-royal-blue dark:hover:border-accent-gold'
            }`}
          >
            All Areas
          </button>
          
          {departmentsData.map((dept) => (
            <button
              key={dept.id}
              onClick={() => setSelectedDept(dept.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                selectedDept === dept.id
                  ? 'bg-royal-blue dark:bg-accent-gold text-white dark:text-navy-dark shadow-md'
                  : 'border border-slate-200 dark:border-slate-805 text-slate-500 dark:text-slate-400 hover:border-royal-blue dark:hover:border-accent-gold'
              }`}
            >
              {dept.name.split('&')[0].trim()}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Grid */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          {filteredFaculty.length > 0 ? (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {filteredFaculty.map((fac) => (
                <motion.div
                  layout
                  key={fac.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 hover-scale shadow-sm hover:shadow-lg transition-all duration-300 group text-center p-6 gap-4"
                >
                  {/* Photo with double border */}
                  <div className="relative w-28 h-28 mx-auto rounded-full overflow-hidden border-2 border-slate-100 dark:border-slate-800 p-1 flex items-center justify-center bg-slate-50 dark:bg-navy-light shrink-0">
                    {fac.image ? (
                      <img
                        src={fac.image}
                        alt={fac.name}
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      <FiUser className="w-12 h-12 text-slate-400 dark:text-slate-500" />
                    )}
                  </div>

                  {/* Name and titles */}
                  <div className="flex flex-col gap-1 items-center">
                    <h3 className="font-serif text-base font-bold text-navy-dark dark:text-white leading-tight">
                      {fac.name}
                    </h3>
                    <p className="text-xs font-semibold text-royal-blue dark:text-accent-gold">
                      {fac.designation}
                    </p>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-1 dark:text-slate-500">
                      {deptMap[fac.department] || fac.department}
                    </span>
                  </div>



                  {/* Email contact banner */}
                  <a
                    href={`mailto:${fac.email}`}
                    className="mt-2 w-full py-2.5 rounded-xl border border-slate-200/80 dark:border-slate-805 bg-slate-50/50 dark:bg-navy-light/40 hover:bg-royal-blue hover:text-white dark:hover:bg-accent-gold dark:hover:text-navy-dark text-slate-650 dark:text-slate-400 flex items-center justify-center gap-2 text-xs font-semibold transition-all duration-300 cursor-pointer"
                  >
                    <FiMail /> Contact Faculty
                  </a>
                </motion.div>
              ))}
            </motion.div>
          ) : (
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
                  No Registers Compiled
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs leading-relaxed">
                  No faculty records found matching "{searchQuery}" under the selected division. Try shifting filter registers.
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

export default Faculty;
