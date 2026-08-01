import React from 'react';
import { Link } from 'react-router-dom';
import { IoSchoolOutline } from 'react-icons/io5';
import { FiTwitter, FiLinkedin, FiGithub, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-50 dark:bg-navy-light border-t border-slate-200 dark:border-slate-850 transition-colors duration-300">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left">
        
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-3 focus:outline-none">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-royal-blue to-accent-gold flex items-center justify-center text-white shadow-md">
              <IoSchoolOutline className="text-xl" />
            </div>
            <span className="font-serif text-lg font-bold tracking-wide text-navy-dark dark:text-luxury-light">
              Campus <span className="text-royal-blue dark:text-accent-gold">Connect</span>
            </span>
          </Link>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
            An elegant student-crafted campus information portal, presenting publicly available university directories, structures, and event timelines.
          </p>
          {/* Social Icons */}
          <div className="flex gap-4 mt-2">
            {[
              { icon: <FiTwitter />, href: 'https://twitter.com', label: 'Twitter' },
              { icon: <FiLinkedin />, href: 'https://linkedin.com', label: 'LinkedIn' },
              { icon: <FiGithub />, href: 'https://github.com', label: 'GitHub' }
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-royal-blue dark:hover:text-accent-gold hover:border-royal-blue dark:hover:border-accent-gold transition-all duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>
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
                128 University Blvd,
                <br />
                Silicon Valley, CA 94043
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FiPhone className="text-royal-blue dark:text-accent-gold text-base" />
              <span>+1 (555) 0192-384</span>
            </li>
            <li className="flex items-center gap-3">
              <FiMail className="text-royal-blue dark:text-accent-gold text-base" />
              <span>info@campusconnect.edu</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="border-t border-slate-200 dark:border-slate-850 py-8 bg-slate-100 dark:bg-[#070b15] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-550 dark:text-slate-500">
          <div>
            &copy; {currentYear} Campus Connect. This is a student-created public library portal.
          </div>
          <div>
            Built with <span className="text-royal-blue dark:text-accent-gold">React</span> &amp; <span className="text-royal-blue dark:text-accent-gold">Tailwind v4</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
