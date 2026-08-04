import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiCheckCircle } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value} = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user types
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
    if (!formData.subject.trim()) newErrors.subject = 'Subject line is required';
    if (!formData.message.trim()) newErrors.message = 'Message body cannot be empty';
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
    setFormData({ name: '', email: '', subject: '', message: '' });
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
          <FiMail className="text-sm" /> Campus Relations
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white my-0">
          Contact Portal
        </h1>
        <p className="max-w-2xl text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed">
          Submit queries to the portal curation squad or request updates to public registry databases.
        </p>
      </div>

      {/* Grid: Form and details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Hand: Contact Coordinates */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="p-8 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 shadow-md flex flex-col gap-8 text-left">
            <h3 className="font-serif text-xl font-bold text-navy-dark dark:text-white my-0">
              Coordinates Info
            </h3>

            <div className="flex flex-col gap-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center shrink-0">
                  <FiMapPin className="text-lg" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 dark:text-slate-500">
                    Location Address
                  </h4>
                  <p className="text-sm font-medium text-slate-655 dark:text-slate-350 mt-1 leading-relaxed">
                    SHREE SWAMI ATMANAND SARASWATI VIDHYA SANKUL
                    <br />
                    Kapodra, Varachha Road,
                    <br />
                    Surat, Gujarat. 395006
                    <br />
                    India
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center shrink-0">
                  <FiPhone className="text-lg" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 dark:text-slate-500">
                    Direct Phone Line
                  </h4>
                  <p className="text-sm font-semibold text-navy-dark dark:text-white mt-1 leading-snug">
                    +91 261 2573552/53
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-royal-blue/10 dark:bg-accent-gold/10 text-royal-blue dark:text-accent-gold flex items-center justify-center shrink-0">
                  <FiMail className="text-lg" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 dark:text-slate-500">
                    Inquiry Coordinates
                  </h4>
                  <p className="text-sm font-semibold text-navy-dark dark:text-white mt-1 leading-snug">
                    admin@ssasit.ac.in
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps placeholder panel */}
          <div className="h-64 rounded-3xl overflow-hidden shadow-inner border border-slate-200 dark:border-slate-855 relative bg-slate-100 dark:bg-navy-cardDark">
            <iframe
              title="Google Map Embed"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.527318889104!2d72.8762919175085!3d21.22280330000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f6b902ee2a1%3A0x116fcdb2bd69883d!2sShree%20Swami%20Atmanand%20Saraswati%20Institute%20of%20Technology!5e0!3m2!1sen!2sin!4v1722681544321!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'contrast(1.1) opacity(0.85)' }}
              allowFullScreen=""
              loading="lazy"
            />
          </div>
        </div>

        {/* Right Hand: Form submission */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              // CONTACT INQUIRY BUILDER FORM
              <motion.form
                key="contact-form"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="p-8 md:p-10 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 shadow-md flex flex-col gap-6 text-left"
                noValidate
              >
                <h3 className="font-serif text-xl font-bold text-navy-dark dark:text-white my-0">
                  Submit Portal Request
                </h3>

                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-semibold text-slate-500 dark:text-slate-455">
                    Your Name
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

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-semibold text-slate-500 dark:text-slate-455">
                    Your Email address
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

                {/* Subject */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-xs font-semibold text-slate-500 dark:text-slate-455">
                    Query Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`px-4.5 py-3 rounded-xl border bg-slate-50 dark:bg-navy-light text-navy-dark dark:text-white focus:outline-none focus:ring-1 text-sm font-sans transition-all duration-200 ${
                      errors.subject
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-slate-200 dark:border-slate-805 focus:border-royal-blue dark:focus:border-accent-gold focus:ring-royal-blue dark:focus:ring-accent-gold'
                    }`}
                  />
                  {errors.subject && (
                    <span className="text-[10px] font-bold text-red-500 mt-1 uppercase tracking-wider">{errors.subject}</span>
                  )}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-semibold text-slate-500 dark:text-slate-455">
                    Message Body
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className={`px-4.5 py-3 rounded-xl border bg-slate-50 dark:bg-navy-light text-navy-dark dark:text-white focus:outline-none focus:ring-1 text-sm font-sans transition-all duration-200 resize-none ${
                      errors.message
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-slate-200 dark:border-slate-805 focus:border-royal-blue dark:focus:border-accent-gold focus:ring-royal-blue dark:focus:ring-accent-gold'
                    }`}
                  ></textarea>
                  {errors.message && (
                    <span className="text-[10px] font-bold text-red-500 mt-1 uppercase tracking-wider">{errors.message}</span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full mt-2 py-3.5 rounded-full bg-royal-blue hover:bg-royal-blue-hover dark:bg-accent-gold dark:hover:bg-accent-gold-bright text-white dark:text-navy-dark font-sans font-bold text-sm tracking-wider shadow-lg transition-all duration-200 cursor-pointer focus:outline-none"
                >
                  Send Inquiry Form
                </button>
              </motion.form>
            ) : (
              // MOCK SUCCESS DIALOGUE
              <motion.div
                key="submit-success"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="p-8 md:p-12 rounded-3xl bg-white dark:bg-navy-cardDark border border-slate-200 dark:border-slate-855 shadow-md flex flex-col items-center gap-6 text-center py-20"
              >
                <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-950/40 text-green-600 dark:text-green-400 flex items-center justify-center text-4xl shadow-inner">
                  <FiCheckCircle />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-navy-dark dark:text-white">
                    Inquiry Logged Successfully
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 max-w-sm leading-relaxed font-light">
                    Thank you, <strong>{formData.name}</strong>. Your inquiry mock ticket has been compiled on client local storage successfully. We will not forward this text as there is no backend server configured.
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-full border border-slate-200 dark:border-slate-805 hover:border-royal-blue dark:hover:border-accent-gold text-slate-500 dark:text-text hover:text-royal-blue dark:hover:text-accent-gold font-sans font-semibold text-xs uppercase tracking-wider transition-colors duration-250 cursor-pointer focus:outline-none"
                >
                  Submit Another Request
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
