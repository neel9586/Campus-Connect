import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiUser, FiActivity, FiMapPin, FiMail, FiServer, FiBookOpen } from 'react-icons/fi';
import departmentsData from '../data/departments.json';
import facultyData from '../data/faculty.json';

const DepartmentDetails = () => {
  const { id } = useParams();

  // Find department data
  const department = departmentsData.find((d) => d.id === id);

  if (!department) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="font-serif text-3xl font-bold text-navy-dark dark:text-white">
          Department Not Found
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mt-4 mb-8">
          The academic department you are looking for does not exist or has been compiled under a different register.
        </p>
        <Link
          to="/departments"
          className="inline-flex items-center gap-2 text-sm font-semibold text-royal-blue dark:text-accent-gold hover:underline"
        >
          <FiArrowLeft /> Back to Academic Departments
        </Link>
      </div>
    );
  }

  // Filter faculty associated with this department
  const filteredFaculty = facultyData.filter((f) => f.department === id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full"
    >
      {/* 1. Header Banner */}
      <section className="relative bg-navy-dark py-20 px-6 md:px-12 text-left overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 z-0">
          <img
            src={department.image}
            alt={department.name}
            className="w-full h-full object-cover opacity-20 filter blur-[2px] scale-102"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-6">
          <Link
            to="/departments"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-gold hover:text-white transition-colors duration-300"
          >
            <FiArrowLeft className="text-sm" /> Back to Departments
          </Link>

          <div>
            <span className="text-royal-blue dark:text-accent-gold font-sans font-bold uppercase tracking-widest text-xs">
              Curriculum Directory
            </span>
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-white mt-2 leading-tight">
              {department.name}
            </h1>
          </div>
        </div>
      </section>

      {/* 2. Content Sections */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
        
        {/* Left Side: HOD Info & Courses */}
        <div className="lg:col-span-4 flex flex-col gap-12">
          
          {/* HOD Profile */}
          <div className="p-8 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 shadow-md flex flex-col gap-5">
            <span className="text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-[10px]">
              Head of Department
            </span>
            
            <div className="flex items-center gap-4">
              {department.hod.image ? (
                <img
                  src={department.hod.image}
                  alt={department.hod.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-royal-blue/20 dark:border-accent-gold/25 shrink-0"
                />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-royal-blue/10 dark:bg-accent-gold/10 border border-royal-blue/20 dark:border-accent-gold/25 flex items-center justify-center text-royal-blue dark:text-accent-gold shrink-0">
                  <FiUser className="text-2xl" />
                </div>
              )}
              <div>
                <h3 className="font-serif text-lg font-bold text-navy-dark dark:text-white my-0">
                  {department.hod.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-normal font-medium">
                  {department.hod.qualification}
                </p>
                {department.hod.email && (
                  <a
                    href={`mailto:${department.hod.email}`}
                    className="text-xs text-royal-blue dark:text-accent-gold hover:underline block mt-1.5 font-medium"
                  >
                    Email-Id: {department.hod.email}
                  </a>
                )}
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light italic">
              "{department.hod.bio}"
            </p>
          </div>

          {/* Courses Offered */}
          <div className="p-8 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 shadow-md flex flex-col gap-6">
            <h3 className="font-serif text-xl font-bold text-navy-dark dark:text-white my-0">
              Syllabus &amp; Seats
            </h3>
            
            <div className="flex flex-col gap-4">
              {department.courses.map((course, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-light border border-slate-200/60 dark:border-slate-850 flex flex-col gap-2"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-royal-blue dark:text-accent-gold">
                    {course.level} Mode
                  </span>
                  <h4 className="text-sm font-bold text-navy-dark dark:text-white leading-snug">
                    {course.name}
                  </h4>
                  <div className="flex justify-between items-center text-xs text-slate-400 font-medium mt-1">
                    <span>Duration: {course.duration}</span>
                    <span>Seats: {course.seats}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Overview, Labs, Faculty Directory, Gallery */}
        <div className="lg:col-span-8 flex flex-col gap-16">
          
          {/* Overview */}
          <section className="flex flex-col gap-4">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-dark dark:text-white my-0">
              Department Overview
            </h2>
            <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-light">
              {department.overview}
            </p>
          </section>


          {/* Associated Faculty members */}
          {filteredFaculty.length > 0 && (
            <section className="flex flex-col gap-6">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy-dark dark:text-white my-0">
                Department Faculty
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredFaculty.map((fac) => (
                  <div
                    key={fac.id}
                    className="p-5 rounded-2xl bg-white dark:bg-navy-cardDark border border-slate-205 dark:border-slate-850 flex items-center gap-4 hover:border-slate-300 dark:hover:border-slate-700 transition-colors duration-250 shadow-sm"
                  >
                    {fac.image ? (
                      <img
                        src={fac.image}
                        alt={fac.name}
                        className="w-14 h-14 rounded-xl object-cover border border-slate-200 dark:border-slate-800 shrink-0"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-slate-100 dark:bg-navy-light/60 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500 shrink-0">
                        <FiUser className="text-xl" />
                      </div>
                    )}
                    <div className="text-left">
                      <h4 className="text-sm font-bold text-navy-dark dark:text-white my-0 leading-snug">
                        {fac.name}
                      </h4>
                      <p className="text-xs text-slate-400 font-medium mt-0.5">
                        {fac.designation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}



        </div>
      </div>
    </motion.div>
  );
};

export default DepartmentDetails;
