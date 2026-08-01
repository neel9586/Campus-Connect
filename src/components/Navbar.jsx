import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { IoSchoolOutline } from 'react-icons/io5';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Explore', path: '/explore' },
    { name: 'Departments', path: '/departments' },
    { name: 'Faculty', path: '/faculty' },
    { name: 'Campus', path: '/campus' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'py-3 shadow-md glass-light dark:glass-dark'
          : 'py-5 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group focus:outline-none">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-royal-blue to-accent-gold flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:scale-105">
            <IoSchoolOutline className="text-2xl" />
          </div>
          <div>
            <span className="font-serif text-lg md:text-xl font-bold tracking-wide text-navy-dark dark:text-luxury-light group-hover:text-royal-blue dark:group-hover:text-accent-gold transition-colors duration-300">
              Campus <span className="font-sans text-royal-blue dark:text-accent-gold">Connect</span>
            </span>
            <p className="text-[10px] tracking-widest uppercase text-slate-400 dark:text-slate-500 font-medium">
              Student Info Portal
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-2">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2 text-sm font-medium tracking-wide rounded-full transition-all duration-300 focus:outline-none ${
                      isActive
                        ? 'text-royal-blue dark:text-accent-gold bg-royal-blue/5 dark:bg-accent-gold/10'
                        : 'text-slate-600 dark:text-slate-350 hover:text-royal-blue dark:hover:text-accent-gold'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800" />

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-navy-dark/40 text-slate-600 dark:text-slate-350 hover:text-royal-blue dark:hover:text-accent-gold hover:border-royal-blue dark:hover:border-accent-gold transition-all duration-300 focus:outline-none cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <FiSun className="text-lg" /> : <FiMoon className="text-lg" />}
          </button>
        </div>

        {/* Mobile Navbar Controls */}
        <div className="flex lg:hidden items-center gap-4">
          {/* Theme Toggle for Mobile */}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full flex items-center justify-center border border-slate-205 dark:border-slate-800 text-slate-600 dark:text-slate-350 focus:outline-none cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <FiSun className="text-md" /> : <FiMoon className="text-md" />}
          </button>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-slate-600 dark:text-slate-350 focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full left-0 w-full mt-1 border-b border-slate-200 dark:border-slate-850 shadow-xl glass-light dark:glass-dark"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <ul className="flex flex-col gap-4">
                {navLinks.map((link, idx) => (
                  <motion.li
                    key={link.path}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <NavLink
                      to={link.path}
                      end={link.path === '/'}
                      className={({ isActive }) =>
                        `block px-4 py-2.5 text-base font-medium rounded-xl transition-all duration-300 ${
                          isActive
                            ? 'text-royal-blue dark:text-accent-gold bg-royal-blue/5 dark:bg-accent-gold/10 font-semibold'
                            : 'text-slate-700 dark:text-slate-300 hover:text-royal-blue dark:hover:text-accent-gold'
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
