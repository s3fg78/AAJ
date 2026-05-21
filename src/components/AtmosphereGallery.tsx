import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, ZoomIn, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { GALLERY_IMAGES } from '../data';

interface AtmosphereGalleryProps {
  language: 'ar' | 'en';
}

export default function AtmosphereGallery({ language }: AtmosphereGalleryProps) {
  const isAr = language === 'ar';
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === null) return;
    setActivePhotoIdx((activePhotoIdx + 1) % GALLERY_IMAGES.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === null) return;
    setActivePhotoIdx((activePhotoIdx - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  };

  return (
    <section id="gallery" className="bg-black-3 py-24 px-6 md:px-16 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="text-right mb-16 max-w-2xl">
          <span className="text-neon text-xs font-black tracking-widest uppercase block mb-3">
            {isAr ? '— الأجواء والمحيط' : '— Beautiful Atmosphere'}
          </span>
          <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight">
            {isAr ? 'لحظات راقية ومريحة كأكوابنا' : 'A Visual Glimpse Of Serenity'}
          </h2>
          <div className="w-16 h-1.5 bg-neon shadow-[0_0_15px_#39FF14] rounded-full mt-4" />
        </div>

        {/* Gallery Bento Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px] md:auto-rows-[220px]">
          {GALLERY_IMAGES.map((img, idx) => {
            const isLarge = idx === 0;
            const isWide = idx === 3;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                onClick={() => setActivePhotoIdx(idx)}
                className={`relative rounded-xl overflow-hidden group cursor-none border border-white/5 shadow-[0_15px_30px_rgba(0,0,0,0.3)]
                  ${isLarge ? 'md:col-span-2 md:row-span-2' : ''}
                  ${isWide ? 'md:col-span-2' : ''}
                `}
              >
                {/* Image */}
                <img
                  src={img.url}
                  alt={isAr ? img.descriptionAr : img.descriptionEn}
                  className="w-full h-full object-cover filter grayscale-[15%] group-hover:grayscale-0 group-hover:scale-106 duration-700 ease-out brightness-85 group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />

                {/* Cover Gradient/Glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060606]/85 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                <div className="absolute inset-0 border border-transparent group-hover:border-neon/30 rounded-xl transition-all duration-300 pointer-events-none" />

                {/* Zoom Icon indicator */}
                <div className="absolute top-4 left-4 p-2 bg-black/60 rounded-full opacity-0 group-hover:opacity-100 transform -translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center">
                  <ZoomIn className="w-4 h-4 text-neon" />
                </div>

                {/* Dynamic Title overlay onhover */}
                <div className="absolute bottom-4 right-4 left-4 text-right transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-sans text-xs md:text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-1 leading-none select-none">
                    {isAr ? img.descriptionAr : img.descriptionEn}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Exquisite Fullscreen Interactive Lightbox */}
        <AnimatePresence>
          {activePhotoIdx !== null && (
            <div className="fixed inset-0 z-110 flex items-center justify-center p-4">
              {/* Overlay shadow backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActivePhotoIdx(null)}
                className="absolute inset-0 bg-black-1/95 backdrop-blur-md"
              />

              {/* Lightbox Panel */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative max-w-5xl w-full z-10 flex flex-col items-center"
              >
                {/* Image display container */}
                <div className="relative w-full aspect-video md:max-h-[65vh] rounded-2xl overflow-hidden border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.9)] bg-black-1 flex items-center justify-center">
                  <img
                    src={GALLERY_IMAGES[activePhotoIdx].url}
                    alt="Atmosphere slide"
                    className="w-full h-full object-contain filter brightness-105"
                    referrerPolicy="no-referrer"
                  />

                  {/* Dark gradient blur description plate */}
                  <div className="absolute bottom-0 right-0 left-0 p-6 bg-gradient-to-t from-black-1 to-transparent text-right">
                    <p className="text-neon font-display font-medium text-xs mb-1">
                      {isAr ? 'الأجواء والروح العامة — مقهى آج' : 'Vibe and Aesthetic — AAJ Cafe'}
                    </p>
                    <p className="text-white font-sans text-sm md:text-base font-bold">
                      {isAr ? GALLERY_IMAGES[activePhotoIdx].descriptionAr : GALLERY_IMAGES[activePhotoIdx].descriptionEn}
                    </p>
                  </div>

                  {/* Carousel Left / Right triggers - styled beautifully */}
                  <button
                    onClick={handlePrev}
                    className="absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-black/60 hover:bg-black/90 text-white hover:text-neon border border-white/15 flex items-center justify-center cursor-none transition-all duration-300"
                    title={isAr ? 'السابق' : 'Previous'}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  <button
                    onClick={handleNext}
                    className="absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-black/60 hover:bg-black/90 text-white hover:text-neon border border-white/15 flex items-center justify-center cursor-none transition-all duration-300"
                    title={isAr ? 'التالي' : 'Next'}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                </div>

                {/* Close Overlay Trigger */}
                <button
                  onClick={() => setActivePhotoIdx(null)}
                  className="mt-6 flex items-center gap-2 bg-white/5 hover:bg-neon border border-white/10 hover:border-neon text-white hover:text-[#060606] py-2.5 px-6 rounded-full font-sans font-bold text-xs tracking-wider transition-all duration-300 cursor-none select-none"
                >
                  <X className="w-4 h-4" />
                  <span>{isAr ? 'إغلاق المعرض' : 'Close Gallery'}</span>
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
