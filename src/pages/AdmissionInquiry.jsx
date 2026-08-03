import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiCheckCircle, FiBookOpen } from 'react-icons/fi';

const AdmissionInquiry = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    stream: 'imsc-it',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const streams = [
    { value: 'imsc-it', label: 'Integrated M.Sc. IT (Sem 1-10)' },
    { value: 'btech-cse', label: 'B.Tech. Computer Engineering' },
    { value: 'btech-ece', label: 'B.Tech. Electronics & Communications' },
    { value: 'mba', label: 'Master of Business Administration (MBA)' },
    { value: 'mtech', label: 'M.Tech. Software Engineering' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email structure';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{8,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please provide a valid phone number';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setIsSubmitted(true);
      setErrors({});
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', phone: '', stream: 'imsc-it', message: '' });
    setIsSubmitted(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-left flex flex-col gap-16"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 dark:border-slate-855 pb-8">
        <div className="inline-flex items-center gap-2 text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
          <FiBookOpen className="text-sm" /> Academic Admissions 2027-2028
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white my-0">
          Admission Inquiry 2K27-28
        </h1>
        <p className="max-w-2xl text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed">
          Begin your journey towards academic distinction. Submit your academic inquiries directly to our enrollment cell.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Admission Info & Timelines */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="p-8 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 shadow-md flex flex-col gap-8">
            <h3 className="font-serif text-xl font-bold text-navy-dark dark:text-white my-0">
              Inquiry Desk Center
            </h3>

            <div className="flex flex-col gap-6 text-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center shrink-0">
                  <FiPhone />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Admissions Helpline</h4>
                  <p className="font-semibold text-navy-dark dark:text-white mt-0.5">+1 (555) 0142-990</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center shrink-0">
                  <FiMail />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Electronic Desk</h4>
                  <p className="font-semibold text-navy-dark dark:text-white mt-0.5">admissions@ssasit.edu</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-slate-100 dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 shadow-inner">
            <h4 className="font-serif text-lg font-bold text-navy-dark dark:text-white mb-4 mt-0">
              Admission Timeline
            </h4>
            <ul className="flex flex-col gap-4 text-xs font-medium text-slate-600 dark:text-slate-400 pl-0 list-none">
              <li className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span>Registration Commencement:</span>
                <span className="font-semibold text-navy-dark dark:text-white">Jan 10, 2027</span>
              </li>
              <li className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span>Inquiry Registration Deadline:</span>
                <span className="font-semibold text-navy-dark dark:text-white">Mar 15, 2027</span>
              </li>
              <li className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span>First Merit Allotment:</span>
                <span className="font-semibold text-navy-dark dark:text-white">Apr 02, 2027</span>
              </li>
              <li className="flex justify-between">
                <span>Counseling Rounds Begin:</span>
                <span className="font-semibold text-navy-dark dark:text-white">May 10, 2027</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Side: Inquiry Form */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="inquiry-form"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="p-8 md:p-10 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 shadow-md flex flex-col gap-6 text-left"
                noValidate
              >
                <h3 className="font-serif text-xl font-bold text-navy-dark dark:text-white my-0">
                  Log Admission Inquiry Ticket
                </h3>

                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-semibold text-slate-500 dark:text-slate-455">
                    Prospect Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`px-4.5 py-3 rounded-xl border bg-slate-50 dark:bg-navy-light text-navy-dark dark:text-white focus:outline-none focus:ring-1 text-sm font-sans transition-all duration-200 ${
                      errors.name
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-slate-200 dark:border-slate-805 focus:border-royal-blue dark:focus:border-accent-gold focus:ring-royal-blue dark:focus:ring-accent-gold'
                    }`}
                  />
                  {errors.name && (
                    <span className="text-[10px] font-bold text-red-500 mt-1 uppercase tracking-wider">{errors.name}</span>
                  )}
                </div>

                {/* Email & Phone grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs font-semibold text-slate-500 dark:text-slate-455">
                      Email address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`px-4.5 py-3 rounded-xl border bg-slate-50 dark:bg-navy-light text-navy-dark dark:text-white focus:outline-none focus:ring-1 text-sm font-sans transition-all duration-200 ${
                        errors.email
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-slate-200 dark:border-slate-805 focus:border-royal-blue dark:focus:border-accent-gold focus:ring-royal-blue dark:focus:ring-accent-gold'
                      }`}
                    />
                    {errors.email && (
                      <span className="text-[10px] font-bold text-red-500 mt-1 uppercase tracking-wider">{errors.email}</span>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-xs font-semibold text-slate-500 dark:text-slate-455">
                      Contact number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`px-4.5 py-3 rounded-xl border bg-slate-50 dark:bg-navy-light text-navy-dark dark:text-white focus:outline-none focus:ring-1 text-sm font-sans transition-all duration-200 ${
                        errors.phone
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-slate-200 dark:border-slate-805 focus:border-royal-blue dark:focus:border-accent-gold focus:ring-royal-blue dark:focus:ring-accent-gold'
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-[10px] font-bold text-red-500 mt-1 uppercase tracking-wider">{errors.phone}</span>
                    )}
                  </div>
                </div>

                {/* Stream Selection */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="stream" className="text-xs font-semibold text-slate-500 dark:text-slate-455">
                    Desired Stream of Study
                  </label>
                  <select
                    id="stream"
                    name="stream"
                    value={formData.stream}
                    onChange={handleChange}
                    className="px-4.5 py-3 rounded-xl border border-slate-200 dark:border-slate-805 bg-slate-50 dark:bg-navy-light text-navy-dark dark:text-white focus:outline-none focus:border-royal-blue dark:focus:border-accent-gold focus:ring-1 focus:ring-royal-blue dark:focus:ring-accent-gold text-sm font-sans transition-all duration-200 cursor-pointer"
                  >
                    {streams.map((stream) => (
                      <option key={stream.value} value={stream.value} className="bg-white dark:bg-navy-dark text-slate-800 dark:text-white">
                        {stream.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Additional Queries */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-semibold text-slate-500 dark:text-slate-455">
                    Inquiry Details / Specific Questions
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="px-4.5 py-3 rounded-xl border border-slate-200 dark:border-slate-805 bg-slate-50 dark:bg-navy-light text-navy-dark dark:text-white focus:outline-none focus:border-royal-blue dark:focus:border-accent-gold focus:ring-1 focus:ring-royal-blue dark:focus:ring-accent-gold text-sm font-sans transition-all duration-200 resize-none"
                    placeholder="Enter details regarding course syllabus, eligibility, and scholarship quotas..."
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full mt-2 py-3.5 rounded-full bg-royal-blue hover:bg-royal-blue-hover dark:bg-accent-gold dark:hover:bg-accent-gold-bright text-white dark:text-navy-dark font-sans font-bold text-sm tracking-wider shadow-lg transition-all duration-200 cursor-pointer focus:outline-none"
                >
                  Submit Inquiry Ticket
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="submit-success"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="p-8 md:p-12 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 shadow-md flex flex-col items-center gap-6 text-center py-20 animate-fade-in"
              >
                <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-950/40 text-green-600 dark:text-green-400 flex items-center justify-center text-4xl shadow-inner">
                  <FiCheckCircle />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-navy-dark dark:text-white">
                    Inquiry Lodged Safely
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 max-w-sm leading-relaxed font-light">
                    Thank you, <strong>{formData.name}</strong>. Your academic inquiry ticket for stream <strong>{streams.find(s => s.value === formData.stream)?.label}</strong> has been logged to the coordinator's desk.
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-full border border-slate-200 dark:border-slate-805 hover:border-royal-blue dark:hover:border-accent-gold text-slate-500 dark:text-text hover:text-royal-blue dark:hover:text-accent-gold font-sans font-semibold text-xs uppercase tracking-wider transition-colors duration-250 cursor-pointer focus:outline-none"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default AdmissionInquiry;
