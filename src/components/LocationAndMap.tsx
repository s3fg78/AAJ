import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Compass, ExternalLink } from 'lucide-react';
import { COFFEE_INFO } from '../data';

interface LocationAndMapProps {
  language: 'ar' | 'en';
}

export default function LocationAndMap({ language }: LocationAndMapProps) {
  const isAr = language === 'ar';

  const details = [
    {
      titleAr: 'العنوان الجغرافي',
      titleEn: 'Physical Address',
      contentAr: COFFEE_INFO.addressAr,
      contentEn: COFFEE_INFO.addressEn,
      icon: <MapPin className="w-5 h-5 text-neon" />
    },
    {
      titleAr: 'رقم هاتف المقهى',
      titleEn: 'Telephone Hotline',
      contentAr: COFFEE_INFO.phoneFormatted,
      contentEn: COFFEE_INFO.phoneFormatted,
      link: `tel:${COFFEE_INFO.phone}`,
      icon: <Phone className="w-5 h-5 text-neon" />
    },
    {
      titleAr: 'أوقات العمل اليومية',
      titleEn: 'Hours of Operation',
      contentAr: COFFEE_INFO.hoursAr,
      contentEn: COFFEE_INFO.hoursEn,
      icon: <Clock className="w-5 h-5 text-neon" />
    },
    {
      titleAr: 'المزايا والخدمات',
      titleEn: 'Services and Facilities',
      contentAr: COFFEE_INFO.servicesAr,
      contentEn: COFFEE_INFO.servicesEn,
      icon: <Compass className="w-5 h-5 text-neon" />
    }
  ];

  return (
    <section id="location" className="bg-black-2 py-24 px-6 md:px-16 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Info detail block */}
        <div className="lg:col-span-6 text-right">
          <span className="text-neon text-xs font-black tracking-widest uppercase block mb-3">
            {isAr ? '— تفضل بزيارتنا الكريمة' : '— Find Us In Riyadh'}
          </span>
          <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight">
            {isAr ? 'نرحب بك في فرع المغرزات' : 'Taste Luxury Live In Riyadh'}
          </h2>
          <div className="w-16 h-1.5 bg-neon shadow-[0_0_15px_#39FF14] rounded-full mt-4 mb-10" />

          {/* Details list */}
          <div className="space-y-8 mb-10">
            {details.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/[0.01] border border-transparent hover:border-white/5 transition-all duration-300"
              >
                <div className="h-11 w-11 rounded-full bg-neon/10 border border-neon/30 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(57,255,20,0.1)] self-center">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-base md:text-lg mb-1">
                    {isAr ? item.titleAr : item.titleEn}
                  </h4>
                  {item.link ? (
                    <a
                      href={item.link}
                      className="text-gray-400 hover:text-neon font-sans text-xs md:text-sm transition-colors duration-300 cursor-none underline"
                    >
                      {isAr ? item.contentAr : item.contentEn}
                    </a>
                  ) : (
                    <p className="text-gray-400 font-sans text-xs md:text-sm leading-relaxed">
                      {isAr ? item.contentAr : item.contentEn}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <a
            href="https://maps.google.com/?q=24.7136,46.6753"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-neon hover:bg-black-1 text-[#060606] hover:text-neon border border-neon py-3.5 px-8 rounded-lg font-sans font-black text-sm tracking-wide transition-all duration-350 shadow-[0_0_20px_rgba(57,255,20,0.3)] transform hover:-translate-y-[2px] cursor-none"
          >
            <span>{isAr ? 'افتح خرائط Google ↗' : 'Launch Google Maps ↗'}</span>
            <ExternalLink className="w-4.5 h-4.5" />
          </a>
        </div>

        {/* Map visual and frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/5 shadow-[0_20px_45px_rgba(0,0,0,0.7)] h-[380px] md:h-[480px] group bg-black-3 flex flex-col justify-between"
        >
          {/* Grayscale filter overlay on standard maps */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.5!2d46.6753!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQyJzQ5LjAiTiA0NsKwNDAnMzEuMSJF!5e0!3m2!1sar!2ssa!4v1"
            className="w-full h-full border-none filter grayscale-[40%] invert-[90%] hue-rotate-[110deg] brightness-[85%] contrast-[105%] group-hover:grayscale-0 group-hover:filter-none transition-all duration-700 ease-out"
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <div className="absolute top-4 right-4 bg-black-1/95 border border-neon/30 text-neon font-display font-medium text-xs py-2 px-4 rounded-lg shadow-[0_0_15px_rgba(57,255,20,0.2)] select-none">
            📍 {isAr ? 'حي المغرزات، الرياض' : 'Al Mughrizat, Riyadh'}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
