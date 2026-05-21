import { motion } from 'motion/react';
import { Phone, Clock, ShoppingCart, Zap, MessageSquare } from 'lucide-react';
import { COFFEE_INFO } from '../data';

interface TakeawaySectionProps {
  language: 'ar' | 'en';
}

export default function TakeawaySection({ language }: TakeawaySectionProps) {
  const isAr = language === 'ar';

  const steps = [
    {
      num: '01',
      titleAr: 'تصفح القائمة واختر طلبك',
      titleEn: 'Browse & Choose Your Drink',
      descAr: 'استعرض تشكيلة القهوة المختصة الساخنة والباردة والحلويات الفاخرة المخبوزة طازجة يومياً.',
      descEn: 'Scroll through select varieties of single origin espressos, lattes, or freshly backed cruncy desserts.',
      icon: <ShoppingCart className="w-5 h-5 text-neon" />
    },
    {
      num: '02',
      titleAr: 'أعطنا مكالمة أو اتصل مسبقاً',
      titleEn: 'Call Us Or Message WhatsApp',
      descAr: `اتصل مسبقاً على الهاتف أو أرسل رسالة بطلبك إلى الرقم الموحد ${COFFEE_INFO.phoneFormatted} وسنهتم بك.`,
      descEn: `Place your quick booking through call or chat at ${COFFEE_INFO.phoneFormatted} and we'll start compiling it immediately.`,
      icon: <Phone className="w-5 h-5 text-neon" />
    },
    {
      num: '03',
      titleAr: 'استلم كيسك الرائع وانطلق',
      titleEn: 'Pick Up & Head Out Seamlessly',
      descAr: 'طلبك سيتم إعداده في تغليف حراري محكم ليحافظ على سخونته ولذته. استلمه واختصر يومك بلا انتظار!',
      descEn: 'Hop in and grab your order packed inside refined eco-friendly thermal insulated carry bags.',
      icon: <Zap className="w-5 h-5 text-neon" />
    }
  ];

  return (
    <section id="takeaway" className="bg-[#060606] py-24 px-6 md:px-16 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-neon/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Step-by-Step Info */}
        <div className="lg:col-span-7 text-right">
          <span className="text-neon text-xs font-black tracking-widest uppercase block mb-3">
            {isAr ? '— احجز طلبك بذكاء' : '— Fast Takeaway Service'}
          </span>
          <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight leading-tight">
            {isAr ? 'طلبك جاهز في دقائق معدودة' : 'Fresh Specialty Brew. Zero Wait.'}
          </h2>
          <div className="w-16 h-1.5 bg-neon shadow-[0_0_15px_#39FF14] rounded-full mt-4 mb-8" />
          
          <p className="text-gray-400 font-sans text-base leading-relaxed mb-10 max-w-2xl">
            {isAr
              ? 'نهتم بوقتك الثمين ولا نرضى سوى بأقصى درجات الكمال. تفضل بطلب قهوتك المفضلة وسنقوم بتحضيرها بعناية بمجرد مكالمتك ليكون كوبك السعيد جاهزاً لحركتك في دقائق.'
              : 'Speed meets extreme craft. Whether you are running late for business meetings or heading for morning cardio, dial-in or order via WhatsApp to find your cup at premium serving warmth.'}
          </p>

          {/* Steps list */}
          <div className="space-y-8 mb-10">
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/[0.01] border border-transparent hover:border-white/5 transition-all duration-300"
              >
                <div className="font-display font-black text-lg text-neon border border-neon/30 h-11 w-11 rounded-full flex items-center justify-center bg-neon/5 shadow-[0_0_15px_rgba(57,255,20,0.1)] shrink-0 self-center">
                  {step.num}
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-base md:text-lg mb-1">
                    {isAr ? step.titleAr : step.titleEn}
                  </h4>
                  <p className="text-gray-400 font-sans text-xs md:text-sm leading-relaxed">
                    {isAr ? step.descAr : step.descEn}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${COFFEE_INFO.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-neon hover:bg-black-1 text-[#060606] hover:text-neon border border-neon py-3.5 px-8 rounded-lg font-sans font-black text-sm tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(57,255,20,0.3)] transform hover:-translate-y-[2px] cursor-none tracking-wider w-full sm:w-auto"
            >
              <Phone className="w-4.5 h-4.5" />
              <span>{isAr ? `اتصل بنا الآن: ${COFFEE_INFO.phoneFormatted}` : `Dial Call: ${COFFEE_INFO.phoneFormatted}`}</span>
            </a>

            <a
              href={`https://wa.me/966567658198?text=${encodeURIComponent(
                isAr
                  ? 'مرحباً مقهى آج، أود طلب قهوة مختصة مسبقاً من فضلكم...'
                  : 'Hello AAJ Coffee, I would like to pre-order some specialty coffee...'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-[#25D366]/10 text-white hover:text-[#25D366] border border-white/10 hover:border-[#25D366]/40 py-3.5 px-8 rounded-lg font-sans font-bold text-sm tracking-wide transition-all duration-300 cursor-none w-full sm:w-auto"
            >
              <MessageSquare className="w-4.5 h-4.5 text-[#25D366]" />
              <span>{isAr ? 'واتساب مسبق الدفع' : 'Chat via WhatsApp'}</span>
            </a>
          </div>
        </div>

        {/* Visual Media Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative h-[380px] sm:h-[480px] rounded-2xl overflow-hidden border border-white/5 shadow-[0_20px_40px_rgba(0,0,0,0.6)] group"
        >
          <img
            src="https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80"
            alt="Barista brewing drink"
            className="w-full h-full object-cover filter brightness-[75%] contrast-105 group-hover:scale-102 transition-all duration-700 ease-out grayscale-[15%]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-transparent to-transparent opacity-80" />
          <div className="absolute inset-0 border border-neon/5 group-hover:border-neon/20 rounded-2xl transition-colors duration-500 pointer-events-none" />

          {/* Floating glowing tag */}
          <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-black-2/95 border border-neon/15 backdrop-blur-md shadow-[0_0_25px_rgba(57,255,20,0.05)]">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-neon/10 border border-neon/30 flex items-center justify-center animate-pulse">
                <Clock className="w-4 h-4 text-neon" />
              </div>
              <div className="text-right flex-1">
                <h4 className="text-white font-display font-medium text-sm md:text-base leading-none mb-1">
                  {isAr ? '⚡ جاهز خلال ٥ دقائق' : '⚡ Ready in 5 Mins'}
                </h4>
                <p className="text-gray-400 font-sans text-xs">
                  {isAr ? 'عند الطلب المسبق هاتفياً' : 'Upon telephone pre-booking'}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
