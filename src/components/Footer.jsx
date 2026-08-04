import React from 'react';
import { Link } from 'react-router-dom';

import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-50 dark:bg-navy-light border-t border-slate-200 dark:border-slate-850 transition-colors duration-300">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left">
        
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-3 focus:outline-none">
            <img
              src="/favicon.png"
              alt="SSASIT Logo"
              className="w-9 h-9 object-contain"
            />
            <span className="font-serif text-lg font-bold tracking-wide text-navy-dark dark:text-luxury-light">
              SSASIT
            </span>
          </Link>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
            An elegant student-crafted campus information portal, presenting publicly available university directories, structures, and event timelines.
          </p>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-navy-dark dark:text-luxury-light font-sans">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm font-medium">
            {[
              { name: 'Home', path: '/' },
              { name: 'Explore Portal', path: '/explore' },
              { name: 'Academic Departments', path: '/departments' },
              { name: 'Faculty Registry', path: '/faculty' }
            ].map((link, idx) => (
              <li key={idx}>
                <Link
                  to={link.path}
                  className="text-slate-500 dark:text-slate-400 hover:text-royal-blue dark:hover:text-accent-gold transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Explore Links Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-navy-dark dark:text-luxury-light font-sans">
            Explore More
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm font-medium">
            {[
              { name: 'Campus Facilities', path: '/campus' },
              { name: 'Latest Events', path: '/events' },
              { name: 'Campus Gallery', path: '/gallery' },
              { name: 'Contact Inquiry', path: '/contact' }
            ].map((link, idx) => (
              <li key={idx}>
                <Link
                  to={link.path}
                  className="text-slate-500 dark:text-slate-400 hover:text-royal-blue dark:hover:text-accent-gold transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Coordinates Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-navy-dark dark:text-luxury-light font-sans">
            Portal Coordinates
          </h4>
          <ul className="flex flex-col gap-3.5 text-sm text-slate-500 dark:text-slate-400">
            <li className="flex items-start gap-3">
              <FiMapPin className="text-royal-blue dark:text-accent-gold text-lg mt-0.5" />
              <span>
                SSASIT Kapodra, Varachha Road, Surat, Gujarat. 395006
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FiPhone className="text-royal-blue dark:text-accent-gold text-base" />
              <span>+91 261 2573552/53</span>
            </li>
            <li className="flex items-center gap-3">
              <FiMail className="text-royal-blue dark:text-accent-gold text-base" />
              <span>admin@ssasit.ac.in</span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
