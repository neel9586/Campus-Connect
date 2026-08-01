import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBookOpen, FiArrowRight } from 'react-icons/fi';
import departmentsData from '../data/departments.json';

const Departments = () => {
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
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 dark:border-slate-850 pb-8">
        <div className="inline-flex items-center gap-2 text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
          <FiBookOpen className="text-sm" /> Academic Centers
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white my-0">
          Academic Departments
        </h1>
        <p className="max-w-2xl text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed">
          Explore specialized engineering divisions, business administration blocks, and modern experimental curriculum paths.
        </p>
      </div>

      {/* Grid of Departments */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {departmentsData.map((dept) => (
          <motion.div
            key={dept.id}
            variants={cardVariants}
            className="flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 hover-scale shadow-md hover:shadow-xl transition-all duration-300 group"
          >
            {/* Dept Image */}
            <div className="relative h-60 overflow-hidden">
              <img
                src={dept.image}
                alt={dept.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            {/* Dept Contents */}
            <div className="p-8 flex flex-col flex-grow gap-4">
              <h2 className="font-serif text-xl font-bold text-navy-dark dark:text-white group-hover:text-royal-blue dark:group-hover:text-accent-gold transition-colors duration-300 my-0">
                {dept.name}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3 flex-grow font-light">
                {dept.shortDescription}
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-400">
                <span>{dept.courses.length} Active Courses</span>
                <span>•</span>
                <span>{dept.laboratories.length} Core Labs</span>
              </div>
              <Link
                to={`/departments/${dept.id}`}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-royal-blue dark:text-accent-gold group/btn mt-2 focus:outline-none"
              >
                Explore Curriculums <FiArrowRight className="group-hover/btn:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Departments;
