import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiImage, FiX, FiInfo, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import galleryData from '../data/gallery.json';

const Gallery = () => {
  const [selectedCat, setSelectedCat] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null); // idx of the filtered list

  const categories = ['all', 'Campus', 'Labs', 'Events', 'Sports', 'Cultural'];

  // Filtered list of gallery items
  const filteredGallery = galleryData.filter(
    (item) => selectedCat === 'all' || item.category === selectedCat
  );

  const handlePrev = (e) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? filteredGallery.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === filteredGallery.length - 1 ? 0 : prev + 1));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-left flex flex-col gap-12"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 dark:border-slate-855 pb-8">
        <div className="inline-flex items-center gap-2 text-royal-blue dark:text-accent-gold font-semibold uppercase tracking-widest text-xs">
          <FiImage className="text-sm" /> Portal Photographic Archives
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-navy-dark dark:text-white my-0">
          Campus Gallery
        </h1>
        <p className="max-w-2xl text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed">
          Stroll through the visual records of our buildings, high-tech computes, tracking arenas, and stage sound ensembles.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2.5">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              selectedCat === cat
                ? 'bg-royal-blue dark:bg-accent-gold text-white dark:text-navy-dark shadow-md'
                : 'border border-slate-200 dark:border-slate-805 text-slate-500 dark:text-slate-400 hover:border-royal-blue dark:hover:border-accent-gold'
            }`}
          >
            {cat === 'all' ? 'All Visuals' : cat}
          </button>
        ))}
      </div>

      {/* Masonry Image Grid */}
      <div className="min-h-[400px]">
        <motion.div
          layout
          className="masonry-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightboxIndex(idx)}
                className="relative rounded-2xl overflow-hidden group cursor-pointer border border-slate-200/80 dark:border-slate-855 shadow-sm hover:shadow-xl transition-all duration-300 h-64 sm:h-72"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />

                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-left">
                  <span className="text-[10px] font-bold text-accent-gold uppercase tracking-widest">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-base font-bold text-white mt-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-350 mt-1 long-clamp-2 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-6"
          >
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col items-center gap-6"
            >
              {/* Media Container */}
              <div className="relative w-full max-h-[70vh] flex items-center justify-center overflow-hidden rounded-3xl border border-white/10 shadow-2xl bg-black">
                
                {/* Image */}
                <img
                  src={filteredGallery[lightboxIndex].url}
                  alt={filteredGallery[lightboxIndex].title}
                  className="max-w-full max-h-[70vh] object-contain"
                />

                {/* Previous Navigation Button */}
                <button
                  onClick={handlePrev}
                  className="absolute left-4 w-12 h-12 rounded-full bg-black/60 border border-white/10 hover:bg-royal-blue text-white flex items-center justify-center text-xl transition-all duration-300 focus:outline-none cursor-pointer"
                  aria-label="Previous image"
                >
                  <FiChevronLeft />
                </button>

                {/* Next Navigation Button */}
                <button
                  onClick={handleNext}
                  className="absolute right-4 w-12 h-12 rounded-full bg-black/60 border border-white/10 hover:bg-royal-blue text-white flex items-center justify-center text-xl transition-all duration-300 focus:outline-none cursor-pointer"
                  aria-label="Next image"
                >
                  <FiChevronRight />
                </button>
              </div>

              {/* Lower Details Card */}
              <div className="w-full max-w-3xl glass-dark rounded-3xl p-6 md:p-8 flex flex-col gap-3 text-left">
                <span className="text-[10px] font-bold text-accent-gold uppercase tracking-widest">
                  {filteredGallery[lightboxIndex].category}
                </span>
                <h3 className="font-serif text-lg md:text-xl font-bold text-white my-0 leading-tight">
                  {filteredGallery[lightboxIndex].title}
                </h3>
                <p className="text-xs md:text-sm text-slate-350 leading-relaxed font-light">
                  {filteredGallery[lightboxIndex].description}
                </p>
                <div className="text-[10px] text-slate-500 font-semibold self-end">
                  Image {lightboxIndex + 1} of {filteredGallery.length}
                </div>
              </div>

              {/* Close Button top corner */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute -top-12 right-2 md:-right-4 w-10 h-10 rounded-full bg-white/10 border border-white/10 hover:bg-red-600 text-white flex items-center justify-center text-lg transition-all duration-300 focus:outline-none cursor-pointer"
                aria-label="Close Lightbox"
              >
                <FiX />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Gallery;
