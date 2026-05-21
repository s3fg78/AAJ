import { motion } from 'motion/react';
import { Award, Calendar, Layers, CupSoda } from 'lucide-react';

interface StatsProps {
  language: 'ar' | 'en';
}

export default function Stats({ language }: StatsProps) {
  const isAr = language === 'ar';

  const statsList = [
    {
      num: '+50',
      labelAr: 'صنف في القائمة',
      labelEn: 'Menu Varieties',
      icon: <Layers className="w-5 h-5 text-neon" />
    },
    {
      num: '7 أيام',
      labelAr: 'مفتوح طوال الأسبوع',
      labelEn: 'Open Every Day',
      icon: <Calendar className="w-5 h-5 text-neon" />
    },
    {
      num: '★ 4.9',
      labelAr: 'تقييم العملاء في قوقل',
      labelEn: 'Customer Star Rating',
      icon: <Award className="w-5 h-5 text-neon" />
    },
    {
      num: 'TakeAway',
      labelAr: 'طلب سريع ومريح',
      labelEn: 'Speedy Takeaway',
      icon: <CupSoda className="w-5 h-5 text-neon" />
    }
  ];

  return (
    <div className="bg-black-3 border-y border-neon/15 py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {statsList.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="flex flex-col items-center justify-center text-center p-4 rounded-xl hover:bg-white/[0.02] border border-transparent hover:border-white/5 transition-all duration-300"
          >
            <div className="h-10 w-10 rounded-full bg-neon/10 border border-neon/25 flex items-center justify-center mb-3 shadow-[0_0_12px_rgba(57,255,20,0.1)]">
              {stat.icon}
            </div>
            <span className="font-display font-black text-2xl md:text-3.5xl text-neon text-neon-glow leading-none mb-2">
              {stat.num}
            </span>
            <span className="text-gray-400 font-sans text-xs md:text-sm font-medium tracking-wide">
              {isAr ? stat.labelAr : stat.labelEn}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
