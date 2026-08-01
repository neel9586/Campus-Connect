import React from 'react';
import { motion } from 'framer-motion';
import { FiCompass, FiTarget, FiEye, FiAward } from 'react-icons/fi';

const Explore = () => {
  const milestones = [
    {
      year: "2012",
      title: "Inception of Portal & Campus",
      description: "Founded with 3 departments (CSE, ECE, Mechanical) to establish a state-of-the-art alternative school."
    },
    {
      year: "2016",
      title: "The Zenith Automated Library",
      description: "Inauguration of our digitized reading hub housing online subscription links and RF inventory tools."
    },
    {
      year: "2019",
      title: "Supercomputing & Research Rings",
      description: "Setting up private core server racks enabling AI modeling and quantum cryptography research."
    },
    {
      year: "25th Ann.",
      title: "Venture Financing and MBA Block",
      description: "Collaboration with global financial blocks to establish the Campus Business Simulation suites."
    },
    {
      year: "2026",
      title: "100% Sustainable Solar Transit",
      description: "Conversion to microgrid panels and introduction of electric autonomous shuttle lines."
    }
  ];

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
      className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-left flex flex-col gap-24"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 dark:border-slate-850 pb-8">
        <div className="inline-flex items-center gap-2 text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
          <FiCompass className="text-sm" /> Explore Campus Connect
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white my-0">
          Our Vision, Mission &amp; Heritage
        </h1>
        <p className="max-w-2xl text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed">
          Deep dive into the records, philosophies, and milestone charts that define our student-managed directory.
        </p>
      </div>

      {/* Vision & Mission Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        <motion.div
          variants={cardVariants}
          className="p-8 md:p-12 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-850 shadow-md hover:shadow-xl transition-shadow duration-300 relative overflow-hidden flex flex-col gap-6"
        >
          <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center text-xl">
            <FiTarget />
          </div>
          <h2 className="font-serif text-2xl font-bold text-navy-dark dark:text-white my-0">
            Our Core Vision
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-450 leading-relaxed font-light">
            To build sound engineers with an aura of human values who are determined for social betterment.
          </p>
        </motion.div>

        <motion.div
          variants={cardVariants}
          className="p-8 md:p-12 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-850 shadow-md hover:shadow-xl transition-shadow duration-300 relative overflow-hidden flex flex-col gap-6"
        >
          <div className="w-12 h-12 rounded-2xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center text-xl">
            <FiEye />
          </div>
          <h2 className="font-serif text-2xl font-bold text-navy-dark dark:text-white my-0">
            Our Mission Statement
          </h2>
          <div className="text-sm text-slate-500 dark:text-slate-450 leading-relaxed font-light flex flex-col gap-3">
            <p>To promote SSASIT into a “Centre of excellence” in the field of Technical Education by:</p>
            <ul className="list-none pl-0 flex flex-col gap-2.5 my-0">
              <li className="flex items-start gap-2">
                <span className="text-royal-blue dark:text-accent-gold select-none font-bold">✓</span>
                <span>Providing state of the art laboratories and institutional facilities</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-royal-blue dark:text-accent-gold select-none font-bold">✓</span>
                <span>Encouraging students to cultivate Innovations, Leadership and Entrepreneurship skills</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-royal-blue dark:text-accent-gold select-none font-bold">✓</span>
                <span>Creating an environment for co-curricular and extra-curricular activities for integrated personality development of students with ethical and moral values.</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </motion.div>

      {/* Principal's Message */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-4 relative flex justify-center">
          <div className="relative group max-w-sm rounded-3xl overflow-hidden border-glow-gold bg-navy-cardDark shadow-xl w-full">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
              alt="Principal Prof. Dr. Jignesh G. Vaghasia"
              className="w-full h-80 lg:h-96 object-cover group-hover:scale-103 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent flex flex-col justify-end p-6 text-left">
              <span className="text-accent-gold text-xs font-bold uppercase tracking-wider">Principal</span>
              <h3 className="font-serif text-lg font-bold text-white mt-1">Prof. Dr. Jignesh G. Vaghasia</h3>
              <p className="text-[11px] text-slate-300">Principal, SSASIT</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8 flex flex-col gap-6 pl-0 lg:pl-6">
          <span className="text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
            Principal's Message
          </span>
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-navy-dark dark:text-white my-0">
            Message from the Principal
          </h2>
          <div className="text-sm text-slate-550 dark:text-slate-450 leading-relaxed flex flex-col gap-4 font-light">
            <p>
              "Today, being in the era of industrialized society, knowledge and innovative Society, we the engineers play very important role. Anything that is produced/manufactured or designed requires engineering knowledge and skills."
            </p>
            <p>
              "In SSASIT, we all are aiming at producing engineers suitable for industry and for higher education and research as well. Fundamentals as well as applied and specialized know how, innovations are essential components of our courses in our institution."
            </p>
            <p>
              "This is considering the requirement of all the stake holders’ students, parents, faculty, staff, management and industry as well as other institutes and research organization. With this, I convey my best wishes to all. Thank you."
            </p>
          </div>
          <div className="flex items-center gap-4 mt-2">
            <div className="w-10 h-10 rounded-full bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center">
              <FiAward className="text-lg" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-dark dark:text-white">
                Prof. Dr. Jignesh G. Vaghasia
              </h4>
              <p className="text-xs text-slate-400">
                Principal, SSASIT
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History and Milestones (Timeline) */}
      <section className="flex flex-col gap-12">
        <div>
          <span className="text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
            Chronological Journey
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white mt-2">
            Campus Milestones
          </h2>
        </div>

        {/* Timeline Desktop/Mobile */}
        <div className="relative border-l border-slate-205 dark:border-slate-800 ml-4 md:ml-8 pl-8 md:pl-12 py-4 flex flex-col gap-12">
          {milestones.map((milestone, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 group"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-6 h-6 rounded-full bg-white dark:bg-navy-dark border-2 border-royal-blue dark:border-accent-gold flex items-center justify-center shadow-md group-hover:scale-115 transition-transform duration-300">
                <span className="w-2 h-2 rounded-full bg-royal-blue dark:bg-accent-gold" />
              </div>

              {/* Year badge */}
              <div className="inline-block text-royal-blue dark:text-accent-gold font-sans font-extrabold text-lg md:text-xl tracking-wide min-w-[90px]">
                {milestone.year}
              </div>

              {/* Milestone Details */}
              <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-850 shadow-sm max-w-2xl text-left">
                <h3 className="text-base md:text-lg font-bold text-navy-dark dark:text-white my-0">
                  {milestone.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default Explore;
