import React from 'react';
import { motion } from 'framer-motion';
import { FiCompass, FiTarget, FiEye, FiAward, FiUser } from 'react-icons/fi';

const Explore = () => {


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
          <FiCompass className="text-sm" /> Explore SSASIT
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
            <div className="w-full h-80 lg:h-96 bg-slate-50 dark:bg-navy-light flex items-center justify-center text-royal-blue/20 dark:text-accent-gold/20">
              <FiUser className="w-32 h-32" />
            </div>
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


    </motion.div>
  );
};

export default Explore;
