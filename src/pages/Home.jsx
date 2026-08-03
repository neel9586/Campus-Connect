import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

import departmentsData from '../data/departments.json';
import eventsData from '../data/events.json';

const Home = () => {

  // Events gallery carousel state
  const [currentEventIdx, setCurrentEventIdx] = useState(0);
  const [isEventsHovered, setIsEventsHovered] = useState(false);

  const nextEvent = () => {
    setCurrentEventIdx((prev) => (prev === eventsData.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (isEventsHovered) return;
    const interval = setInterval(() => {
      nextEvent();
    }, 4000);
    return () => clearInterval(interval);
  }, [isEventsHovered]);

  // Departments vertical scrolling row states
  const [activeRowIdx, setActiveRowIdx] = useState(0);
  const totalRows = 3;
  const [isHovered, setIsHovered] = useState(false);

  const nextRow = () => {
    setActiveRowIdx((prev) => (prev === totalRows - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      nextRow();
    }, 3000);
    return () => clearInterval(interval);
  }, [isHovered]);




  // Animation variants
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
      className="w-full"
    >
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-6 md:px-12 overflow-hidden bg-navy-dark">
        {/* Background Image with elegant overlay overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=85"
            alt="SSASIT Hero"
            className="w-full h-full object-cover opacity-35 dark:opacity-25 filter grayscale-[20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/60 via-transparent to-navy-dark/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center gap-6 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2.5 px-4.5 py-1.5 rounded-full border border-accent-gold/30 bg-accent-gold/10 text-accent-gold font-sans font-medium text-xs tracking-widest uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-pulse" />
            Independent Student Portal
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight"
          >
            Step Into the Hub of <br />
            <span className="font-sans text-gradient-gold font-extrabold">Academic Excellence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl text-slate-300 text-base md:text-xl font-normal leading-relaxed tracking-wide"
          >
            Welcome to SSASIT. Explore active faculty archives, modern lab facilities, and chronological event tables compiled by student scholars.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4.5 min-w-[200px]"
          >
            <Link
              to="/explore"
              className="px-8 py-3.5 rounded-full bg-royal-blue hover:bg-royal-blue-hover text-white font-semibold text-sm tracking-wider flex items-center justify-center gap-2 shadow-lg filter hover:brightness-110 transition-all duration-300 focus:outline-none cursor-pointer"
            >
              Explore Portal <FiArrowRight className="text-base" />
            </Link>
          </motion.div>
        </div>
      </section>


      {/* 3. Academic Departments */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto text-left">
        <div className="flex flex-col md:flex-row justify-between items-baseline gap-4 mb-16">
          <div>
            <span className="text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
              Elite Academics
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white mt-2">
              Academic Departments
            </h2>
          </div>
        </div>

        <div
          className="relative w-full group/slider"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative w-full">
            <div className="overflow-hidden min-h-[170px] w-full py-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRowIdx}
                  initial={{ opacity: 0, x: 45 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -45 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                  {departmentsData.slice(activeRowIdx * 4, (activeRowIdx + 1) * 4).map((dept) => (
                    <div
                      key={dept.id}
                      className="flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-navy-cardDark border border-slate-205 dark:border-slate-850 hover:border-royal-blue dark:hover:border-accent-gold hover-scale shadow-sm hover:shadow-md transition-all duration-300 group text-left min-h-[150px]"
                    >
                      <div className="flex flex-col gap-3">
                        <Link to={`/departments/${dept.id}`}>
                          <h3 className="font-serif text-lg font-bold text-navy-dark dark:text-white group-hover:text-royal-blue dark:group-hover:text-accent-gold transition-colors duration-250 leading-snug cursor-pointer">
                            {dept.name}
                          </h3>
                        </Link>
                        <span className="text-xs font-semibold py-1 px-3 rounded-full bg-slate-50 dark:bg-navy-light/40 border border-slate-205 dark:border-slate-800 text-royal-blue dark:text-accent-gold self-start">
                          Intake: 120
                        </span>
                      </div>
                      <Link
                        to={`/departments/${dept.id}`}
                        className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-royal-blue dark:group-hover:text-accent-gold transition-colors duration-250 mt-4 self-end cursor-pointer"
                      >
                        View Details <FiArrowRight />
                      </Link>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Pagination Dots (Horizontal) */}
          <div className="flex gap-2 justify-center items-center mt-4">
            {[...Array(totalRows)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveRowIdx(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-305 cursor-pointer ${
                  activeRowIdx === idx ? 'bg-royal-blue dark:bg-accent-gold scale-125' : 'bg-slate-300 dark:bg-white/20'
                }`}
                aria-label={`Go to row ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Events Gallery Carousel */}
      <section className="w-full py-20 px-6 md:px-12 bg-white dark:bg-slate-950 text-navy-dark dark:text-white transition-colors duration-300 text-left relative overflow-hidden border-y border-slate-205 dark:border-slate-850">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-50/10 via-white to-white dark:from-blue-950/20 dark:via-slate-950 dark:to-slate-950 z-0 transition-colors duration-300" />
        
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
              Campus Highlights
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white leading-tight">
              Events Gallery
            </h2>
          </div>

          <div
            className="relative w-full h-[320px] md:h-[450px] rounded-3xl overflow-hidden border border-slate-205 dark:border-slate-800/80 group"
            onMouseEnter={() => setIsEventsHovered(true)}
            onMouseLeave={() => setIsEventsHovered(false)}
          >
            {/* Slide Image */}
            <img
              src={eventsData[currentEventIdx].banner}
              alt={eventsData[currentEventIdx].title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

            {/* Slide Title/Info */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 flex flex-col gap-3">
              <span className="text-royal-blue dark:text-accent-gold text-xs uppercase tracking-widest font-semibold">
                {eventsData[currentEventIdx].category}
              </span>
              <h3 className="font-serif text-2xl md:text-4xl font-bold text-white tracking-tight">
                {eventsData[currentEventIdx].title}
              </h3>
              <p className="max-w-2xl text-slate-300 text-xs md:text-sm leading-relaxed line-clamp-2 md:line-clamp-none">
                {eventsData[currentEventIdx].description}
              </p>
              <span className="text-slate-450 text-[11px] md:text-xs mt-1">
                Date: {eventsData[currentEventIdx].date} | Location: {eventsData[currentEventIdx].location}
              </span>
            </div>

            {/* Indicator dots top right */}
            <div className="absolute top-6 right-8 flex gap-2">
              {eventsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentEventIdx(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    currentEventIdx === idx ? 'bg-royal-blue dark:bg-accent-gold w-5' : 'bg-white/40'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Campus Highlights */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto text-left">
        <div className="flex flex-col md:flex-row justify-between items-baseline gap-4 mb-16">
          <div>
            <span className="text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
              State-of-the-art Infrastructure
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white mt-2">
              Campus Highlights
            </h2>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col justify-between p-6 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-205 dark:border-slate-850 shadow-md aspect-video w-full bg-black"
          >
            <iframe
              className="w-full h-full rounded-2xl"
              src="https://www.youtube.com/embed/_-DtSqFdUXs"
              title="SSASIT Campus Tour Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </motion.div>
        </div>
      </section>

      {/* 6. Vision & Mission Section */}
      <section className="py-24 bg-slate-50 dark:bg-navy-light/40 border-y border-slate-205 dark:border-slate-850 transition-colors duration-300 text-left">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">
          <div className="flex flex-col gap-2 text-center">
            <span className="text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
              Institutional Values
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white my-0 leading-tight">
              Vision &amp; Mission
            </h2>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
          >
            {/* Vision Card */}
            <motion.div
              variants={cardVariants}
              className="p-8 md:p-10 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-205 dark:border-slate-850 shadow-md hover:shadow-xl hover-scale transition-all duration-300 relative overflow-hidden flex flex-col gap-6"
            >
              <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center text-xl shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-serif text-2xl font-bold text-navy-dark dark:text-white my-0 leading-tight">
                  Our Core Vision
                </h3>
                <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-light mt-1">
                  To build sound engineers with an aura of human values who are determined for social betterment.
                </p>
              </div>
            </motion.div>

            {/* Mission Card */}
            <motion.div
              variants={cardVariants}
              className="p-8 md:p-10 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-205 dark:border-slate-850 shadow-md hover:shadow-xl hover-scale transition-all duration-300 relative overflow-hidden flex flex-col gap-6"
            >
              <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center text-xl shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-serif text-2xl font-bold text-navy-dark dark:text-white my-0 leading-tight">
                  Our Mission Statement
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-light mt-1 mb-2">
                  To promote SSASIT into a “Centre of excellence” in the field of Technical Education by:
                </p>
                <ul className="list-none pl-0 flex flex-col gap-3 my-0">
                  <li className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400 font-light">
                    <span className="text-royal-blue dark:text-accent-gold select-none font-bold">✓</span>
                    <span>Providing state of the art laboratories and institutional facilities</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400 font-light">
                    <span className="text-royal-blue dark:text-accent-gold select-none font-bold">✓</span>
                    <span>Encouraging students to cultivate Innovations, Leadership and Entrepreneurship skills</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400 font-light">
                    <span className="text-royal-blue dark:text-accent-gold select-none font-bold">✓</span>
                    <span>Creating an environment for co-curricular and extra-curricular activities for integrated personality development of students with ethical and moral values.</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>


    </motion.div>
  );
};

export default Home;
