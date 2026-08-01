import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiClock, FiUser, FiCheckCircle } from 'react-icons/fi';
import facilitiesData from '../data/facilities.json';

const FacilityDetails = () => {
  const { id } = useParams();

  // Find facility data
  const facility = facilitiesData.find((f) => f.id === id);

  if (!facility) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="font-serif text-3xl font-bold text-navy-dark dark:text-white">
          Facility Register Not Found
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mt-4 mb-8">
          The campus infrastructure zone you requested does not exist or has been archived.
        </p>
        <Link
          to="/campus"
          className="inline-flex items-center gap-2 text-sm font-semibold text-royal-blue dark:text-accent-gold hover:underline"
        >
          <FiArrowLeft /> Back to Campus Facilities
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full"
    >
      {/* Header Banner */}
      <section className="relative bg-navy-dark py-20 px-6 md:px-12 text-left overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 z-0">
          <img
            src={facility.image}
            alt={facility.name}
            className="w-full h-full object-cover opacity-20 filter blur-[2px] scale-102"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-6">
          <Link
            to="/campus"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-gold hover:text-white transition-colors duration-300"
          >
            <FiArrowLeft className="text-sm" /> Back to Facilities
          </Link>

          <div>
            <span className="text-royal-blue dark:text-accent-gold font-sans font-bold uppercase tracking-widest text-xs">
              Campus Infrastructure
            </span>
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-white mt-2 leading-tight">
              {facility.name}
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
        
        {/* Left Side: operating coordinates */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          
          <div className="p-8 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 shadow-md flex flex-col gap-6">
            <h3 className="font-serif text-xl font-bold text-navy-dark dark:text-white my-0">
              Operations
            </h3>

            {/* Operating Hours */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center shrink-0">
                <FiClock className="text-lg" />
              </div>
              <div>
                <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">
                  Timings
                </h4>
                <p className="text-sm font-semibold text-navy-dark dark:text-white mt-1 leading-snug">
                  {facility.timings}
                </p>
              </div>
            </div>

            {/* Contact Person */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center shrink-0">
                <FiUser className="text-lg" />
              </div>
              <div>
                <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">
                  Point of Contact
                </h4>
                <p className="text-sm font-semibold text-navy-dark dark:text-white mt-1 leading-snug">
                  {facility.contactPerson}
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Right Side: Detailed parameters */}
        <div className="lg:col-span-8 flex flex-col gap-12">
          
          {/* Detailed Overview */}
          <section className="flex flex-col gap-4">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-dark dark:text-white my-0">
              Detailed Overview
            </h2>
            <p className="text-sm md:text-base text-slate-550 dark:text-slate-400 leading-relaxed font-light">
              {facility.detailedOverview}
            </p>
          </section>

          {/* Features */}
          <section className="flex flex-col gap-6">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-dark dark:text-white my-0">
              Key Features &amp; Specifications
            </h2>
            <div className="flex flex-col gap-4">
              {facility.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-navy-cardDark border border-slate-200/80 dark:border-slate-855 shadow-sm"
                >
                  <FiCheckCircle className="text-royal-blue dark:text-accent-gold text-lg mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-655 dark:text-slate-350 leading-relaxed font-light">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </section>

        </div>

      </div>
    </motion.div>
  );
};

export default FacilityDetails;
