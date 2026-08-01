import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiBookOpen, FiActivity, FiUsers, FiAward } from 'react-icons/fi';
import { RiDoubleQuotesR } from 'react-icons/ri';
import departmentsData from '../data/departments.json';
import eventsData from '../data/events.json';
import facilitiesData from '../data/facilities.json';

const Home = () => {
  // Testimonials state
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  
  // Events gallery carousel state
  const [currentEventIdx, setCurrentEventIdx] = useState(0);

  const prevEvent = () => {
    setCurrentEventIdx((prev) => (prev === 0 ? eventsData.length - 1 : prev - 1));
  };

  const nextEvent = () => {
    setCurrentEventIdx((prev) => (prev === eventsData.length - 1 ? 0 : prev + 1));
  };

  // Departments vertical scrolling row states
  const [activeRowIdx, setActiveRowIdx] = useState(0);
  const totalRows = 3;

  const prevRow = () => {
    setActiveRowIdx((prev) => (prev === 0 ? totalRows - 1 : prev - 1));
  };

  const nextRow = () => {
    setActiveRowIdx((prev) => (prev === totalRows - 1 ? 0 : prev + 1));
  };

  const testimonials = [
    {
      name: "Christina Sterling",
      role: "Class of 2025, CSE",
      quote: "The Zenith AI Lab provided me the resources to build real-world models. The faculty acted as mentors, shaping my engineering worldview.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Arthur Pendelton",
      role: "Graduate, MBA",
      quote: "Campus Connect's business ecosystem matches global standards. The Bloomberg terminal room gave me real financial modeling experience.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Divya Nair",
      role: "Class of 2026, ECE",
      quote: "Working in the VLSI labs with top instruments has clarified hardware layouts beyond standard textbook diagrams.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
    }
  ];

  const stats = [
    { label: "Elite Students", count: "8,500+", icon: <FiUsers /> },
    { label: "Expert Faculty", count: "450+", icon: <FiAward /> },
    { label: "Tech Departments", count: "12+", icon: <FiBookOpen /> },
    { label: "Active Courses", count: "45+", icon: <FiActivity /> }
  ];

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
            alt="Campus Connect Hero"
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
            Welcome to Campus Connect. Explore active faculty archives, modern lab facilities, and chronological event tables compiled by student scholars.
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

      {/* 2. Dynamic Counters / Statistics */}
      <section className="relative z-10 -mt-16 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 md:p-12 rounded-3xl glass-light dark:glass-dark shadow-2xl"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="flex flex-col items-center justify-center text-center gap-2 p-4 border-r border-slate-205 dark:border-slate-800/60 last:border-0"
            >
              <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center text-xl mb-1 shadow-inner">
                {stat.icon}
              </div>
              <span className="font-sans text-3xl md:text-4xl font-extrabold text-navy-dark dark:text-white tracking-tight">
                {stat.count}
              </span>
              <span className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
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

        <div className="relative w-full group/slider">
          <div className="relative w-full">
            {/* Previous Button (Left) */}
            <button
              onClick={prevRow}
              className="absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-navy-dark dark:text-white transition-all cursor-pointer border border-slate-205 dark:border-slate-800 flex items-center justify-center shadow-lg lg:opacity-0 lg:group-hover/slider:opacity-100 duration-350"
              aria-label="Previous page"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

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

            {/* Next Button (Right) */}
            <button
              onClick={nextRow}
              className="absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-navy-dark dark:text-white transition-all cursor-pointer border border-slate-205 dark:border-slate-800 flex items-center justify-center shadow-lg lg:opacity-0 lg:group-hover/slider:opacity-100 duration-350"
              aria-label="Next page"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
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
      <section className="w-full py-20 px-6 md:px-12 bg-slate-950 text-white text-left relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-950/20 via-slate-950 to-slate-950 z-0" />
        
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
              Campus Highlights
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight">
              Events Gallery
            </h2>
          </div>

          <div className="relative w-full h-[320px] md:h-[450px] rounded-3xl overflow-hidden border border-slate-800/80 group">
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

            {/* Navigation buttons */}
            <button
              onClick={prevEvent}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/40 hover:bg-black/60 border border-slate-700/50 hover:border-slate-500 text-white flex items-center justify-center transition-all duration-200 cursor-pointer shadow-lg backdrop-blur-sm"
              aria-label="Previous event"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextEvent}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/40 hover:bg-black/60 border border-slate-700/50 hover:border-slate-500 text-white flex items-center justify-center transition-all duration-205 cursor-pointer shadow-lg backdrop-blur-sm"
              aria-label="Next event"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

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

      {/* 5. Campus Highlights / Facilities */}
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
          <Link
            to="/campus"
            className="flex items-center gap-2 text-sm font-semibold text-royal-blue dark:text-accent-gold hover:underline transition-all duration-300"
          >
            Explore Campus Map <FiArrowRight />
          </Link>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Playable Video Player */}
          <motion.div
            variants={cardVariants}
            className="lg:col-span-7 flex flex-col justify-between p-6 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-850 shadow-md flex-grow"
          >
            <div className="flex flex-col gap-2 mb-4">
              <h3 className="font-serif text-xl font-bold text-navy-dark dark:text-white my-0">
                Playable Campus Tour
              </h3>
              <p className="text-xs text-slate-550 dark:text-slate-400 font-light">
                Take a virtual walkthrough of our infrastructure, facilities, and dynamic student hub.
              </p>
            </div>
            
            <div className="relative rounded-2xl overflow-hidden aspect-video border border-slate-105 dark:border-slate-800 bg-black shadow-inner flex-grow">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/_-DtSqFdUXs"
                title="SSASIT Campus Tour Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </motion.div>

          {/* Vertical stacked highlights list */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {facilitiesData.slice(0, 2).map((facility) => (
              <motion.div
                key={facility.id}
                variants={cardVariants}
                className="flex flex-col sm:flex-row rounded-2xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-850 hover-scale shadow-md hover:shadow-xl transition-all duration-300 group overflow-hidden h-full"
              >
                {/* Facility Image */}
                <div className="relative w-full sm:w-2/5 h-48 sm:h-auto overflow-hidden shrink-0">
                  <img
                    src={facility.image}
                    alt={facility.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>

                {/* Content info */}
                <div className="p-6 flex flex-col justify-between flex-grow gap-3 text-left">
                  <div className="flex flex-col gap-2">
                    <h2 className="font-serif text-lg font-bold text-navy-dark dark:text-white group-hover:text-royal-blue dark:group-hover:text-accent-gold transition-colors duration-300 my-0 leading-snug">
                      {facility.name}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed font-light">
                      {facility.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-slate-450 font-semibold border-t border-slate-100 dark:border-slate-800 pt-3 mt-1">
                    <span>{facility.timings.split('(')[0].trim()}</span>
                    <Link
                      to={`/campus/${facility.id}`}
                      className="inline-flex items-center gap-1 text-royal-blue dark:text-accent-gold hover:underline focus:outline-none"
                    >
                      Details &raquo;
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 6. Testimonials Slider */}
      <section className="py-24 bg-slate-50 dark:bg-navy-light/40 border-y border-slate-205 dark:border-slate-850 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-10">
          <div className="flex flex-col gap-2">
            <span className="text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
              Student Perspectives
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white">
              Scholar Voices
            </h2>
          </div>

          <div className="relative w-full min-h-[220px] flex flex-col items-center justify-center p-8 bg-white dark:bg-navy-cardDark rounded-3xl border border-slate-200/80 dark:border-slate-850 shadow-lg text-center">
            <RiDoubleQuotesR className="text-6xl text-royal-blue/10 dark:text-accent-gold/15 absolute top-6 left-8" />
            <p className="relative z-10 text-base md:text-lg italic text-slate-655 dark:text-slate-300 leading-relaxed max-w-2xl">
              "{testimonials[activeTestimonial].quote}"
            </p>
            <div className="mt-8 flex items-center gap-4">
              <img
                src={testimonials[activeTestimonial].avatar}
                alt={testimonials[activeTestimonial].name}
                className="w-12 h-12 rounded-full object-cover border border-royal-blue/20 dark:border-accent-gold/25"
              />
              <div className="text-left">
                <h4 className="font-bold text-navy-dark dark:text-white text-sm">
                  {testimonials[activeTestimonial].name}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {testimonials[activeTestimonial].role}
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-700 transition-all duration-300 focus:outline-none cursor-pointer ${
                  activeTestimonial === idx
                    ? 'bg-royal-blue border-royal-blue dark:bg-accent-gold dark:border-accent-gold w-6'
                    : 'bg-white dark:bg-slate-800'
                }`}
                aria-label={`Show testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Call To Action Footer Banner */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto text-center">
        <div className="rounded-3xl p-12 md:p-16 bg-gradient-to-br from-royal-blue to-blue-800 dark:from-navy-cardDark dark:to-navy-light text-white border-glow-gold relative overflow-hidden flex flex-col items-center gap-6">
          <h2 className="font-serif text-3xl md:text-5xl font-bold">
            Ready to Connect?
          </h2>
          <p className="max-w-xl text-slate-205 text-sm md:text-base leading-relaxed font-light">
            Search faculty publications, filter events timeline databases, and explore premium facilities inside this student-crafted portal. All details are completely static cache offline-ready.
          </p>
          <Link
            to="/contact"
            className="px-8 py-3.5 rounded-full bg-white dark:bg-accent-gold text-royal-blue dark:text-navy-dark font-semibold text-sm tracking-wider hover:bg-slate-100 hover:scale-102 transition-all duration-300 cursor-pointer"
          >
            Contact Portal Administrators
          </Link>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
