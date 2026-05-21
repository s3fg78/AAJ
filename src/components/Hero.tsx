import { motion } from 'motion/react';
import { Coffee, MapPin, ArrowLeft, ArrowRight } from 'lucide-react';

interface HeroProps {
  language: 'ar' | 'en';
}

export default function Hero({ language }: HeroProps) {
  const isAr = language === 'ar';

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#060606] pt-24 pb-16 px-6 md:px-16">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[20%] right-[10%] w-[250px] md:w-[450px] h-[250px] md:h-[450px] rounded-full bg-neon/10 blur-[80px] md:blur-[130px] pointer-events-none animate-[pulse_8s_infinite]" />
      <div className="absolute bottom-[10%] left-[5%] w-[180px] md:w-[300px] h-[180px] md:h-[300px] rounded-full bg-neon/5 blur-[60px] md:blur-[100px] pointer-events-none animate-[pulse_12s_infinite]" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.025)_1px,transparent_1px)] bg-[size:50px_50px] mask-[radial-gradient(ellipse_at_center,black_45%,transparent_85%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Content Side */}
        <div className="lg:col-span-7 flex flex-col items-start text-right">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 border border-neon/30 bg-neon/5 hover:bg-neon/10 rounded-full px-4 py-1.5 mb-6 shadow-[0_0_15px_rgba(57,255,20,0.1)] transition-all duration-300"
          >
            <Coffee className="w-3.5 h-3.5 text-neon" />
            <span className="text-neon font-sans text-xs font-bold tracking-wider uppercase">
              {isAr ? '☕ مقهى راقٍ في الرياض' : '☕ Sophisticated Cafe in Riyadh'}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display font-black text-4xl sm:text-6xl lg:text-7xl leading-[1.08] tracking-tight text-white mb-6 select-none"
          >
            {isAr ? (
              <>
                كل رشفة <br />
                <span className="text-neon text-neon-glow">تجربة</span> لا <br />
                تُنسى
              </>
            ) : (
              <>
                Every Sip Is An <br />
                <span className="text-neon text-neon-glow">Aesthetic</span> <br />
                Journey
              </>
            )}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-gray-400 font-sans text-base md:text-lg leading-relaxed max-w-lg mb-8"
          >
            {isAr
              ? 'قهوة مختارة بعناية من سلالات البن العريقة، حلويات فاخرة مخبوزة بحب، وأجواء خلابة ومريحة. تجدنا في حي المغرزات، الرياض — واحتك المفضلة لبداية ملهمة.'
              : 'Our specialty coffee beans are curated from exquisite single origins. Explore delicious hand-crafted pastry treats inside an immersive social sanctuary at Al Mughrizat, Riyadh.'}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 bg-neon hover:bg-[#060606] text-[#060606] hover:text-neon border border-neon py-3.5 px-8 rounded-lg font-sans font-black text-sm tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(57,255,20,0.35)] transform hover:-translate-y-1 cursor-none hover:shadow-[0_0_35px_rgba(57,255,20,0.55)] w-full sm:w-auto"
            >
              <span>{isAr ? 'استعرض القائمة' : 'Explore Menu'}</span>
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </a>

            <a
              href="#location"
              className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 text-white hover:text-neon border border-white/20 hover:border-neon/50 py-3.5 px-8 rounded-lg font-sans font-bold text-sm tracking-wide transition-all duration-300 transform hover:-translate-y-1 cursor-none w-full sm:w-auto"
            >
              <MapPin className="w-4 h-4 text-neon" />
              <span>{isAr ? 'عرض الموقع' : 'Interactive Map'}</span>
            </a>
          </motion.div>
        </div>

        {/* Visual Media Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          className="lg:col-span-5 relative w-full h-[320px] sm:h-[450px] lg:h-[550px] rounded-2xl overflow-hidden border border-white/10 group shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
        >
          {/* Image */}
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&q=80"
            alt="AAJ Cafe Brewed Coffee"
            className="w-full h-full object-cover filter grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out brightness-90 group-hover:brightness-100"
            referrerPolicy="no-referrer"
          />

          {/* Glowing framing borders */}
          <div className="absolute inset-0 border border-neon/10 group-hover:border-neon/30 rounded-2xl transition-colors duration-500 pointer-events-none" />

          {/* Gradients to merge into background */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-transparent to-transparent opacity-85" />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#060606]/40 opacity-70" />

          {/* Details floating tag */}
          <div className="absolute bottom-6 right-6 left-6 p-4 rounded-xl bg-black-2/80 backdrop-blur-md border border-white/10 flex items-center justify-between">
            <div>
              <p className="text-white font-display font-bold text-sm">
                {isAr ? 'مقهى آج المختص' : 'AAJ Specialty Cafe'}
              </p>
              <p className="text-neon font-sans text-xs font-semibold">
                {isAr ? 'الرياض، حي المغرزات' : 'Al Mughrizat, Riyadh'}
              </p>
            </div>
            <div className="h-9 w-9 rounded-full bg-neon text-[#060606] flex items-center justify-center font-display font-black text-xs shadow-[0_0_15px_rgba(57,255,20,0.4)]">
              AAJ
            </div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
