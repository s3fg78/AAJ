import { Coffee, Instagram, Twitter, Linkedin, Phone } from 'lucide-react';
import { COFFEE_INFO } from '../data';

interface FooterProps {
  language: 'ar' | 'en';
}

export default function Footer({ language }: FooterProps) {
  const isAr = language === 'ar';

  const socialLinks = [
    { name: 'Instagram', icon: <Instagram className="w-4 h-4" />, href: 'https://instagram.com' },
    { name: 'Twitter', icon: <Twitter className="w-4 h-4" />, href: 'https://twitter.com' },
    { name: 'LinkedIn', icon: <Linkedin className="w-4 h-4" />, href: 'https://linkedin.com' },
  ];

  return (
    <footer className="bg-[#060606] border-t border-white/5 py-16 px-6 md:px-16 text-right relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
        
        {/* Brand Col */}
        <div className="md:col-span-5 flex flex-col items-start gap-4">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="h-9 w-9 rounded-lg bg-neon/10 border border-neon/30 flex items-center justify-center group-hover:border-neon transition-all duration-300 shadow-[0_0_12px_rgba(57,255,20,0.1)]">
              <Coffee className="w-4.5 h-4.5 text-neon" />
            </div>
            <span className="font-display font-black text-xl tracking-tight text-white group-hover:text-neon transition-colors">
              AAJ <span className="text-neon text-neon-glow">Coffee</span>
            </span>
          </a>
          <p className="text-gray-400 font-sans text-xs md:text-sm leading-relaxed max-w-sm">
            {isAr
              ? 'ملاذك الآمن للقهوة المختصة المحضرة بأعلى معايير الإتقان، وحلوياتنا الفاخرة المخبوزة طازجة خصيصاً لك. نسعى لجعلك تسعد بكل كوب ورشفة.'
              : 'Our ultimate luxury coffee escape in Al Mughrizat. Unwind with exquisite double shot espressos, beautiful custom lattes, and golden flaky pastries baked daily with dedication.'}
          </p>
        </div>

        {/* Links Col */}
        <div className="md:col-span-3 flex flex-col items-start gap-4">
          <h4 className="text-white font-display font-bold text-sm tracking-widest uppercase">
            {isAr ? 'روابط سريعة' : 'Quick Navigation'}
          </h4>
          <ul className="space-y-2.5">
            <li>
              <a href="#menu" className="text-gray-400 hover:text-neon text-xs md:text-sm transition-colors duration-200 cursor-none">
                {isAr ? 'قائمة القهوة والحلا' : 'Boutique Menu'}
              </a>
            </li>
            <li>
              <a href="#takeaway" className="text-gray-400 hover:text-neon text-xs md:text-sm transition-colors duration-200 cursor-none">
                {isAr ? 'خدمة تيك اواي السريعة' : 'Express Takeaway'}
              </a>
            </li>
            <li>
              <a href="#gallery" className="text-gray-400 hover:text-neon text-xs md:text-sm transition-colors duration-200 cursor-none">
                {isAr ? 'الأجواء والتوثيق المائي' : 'Atmosphere Gallery'}
              </a>
            </li>
            <li>
              <a href="#location" className="text-gray-400 hover:text-neon text-xs md:text-sm transition-colors duration-200 cursor-none">
                {isAr ? 'تفاصيل الفرع والموقع' : 'Physical Location'}
              </a>
            </li>
          </ul>
        </div>

        {/* Contact/Supports Col */}
        <div className="md:col-span-4 flex flex-col items-start gap-4">
          <h4 className="text-white font-display font-bold text-sm tracking-widest uppercase">
            {isAr ? 'تواصل معنا' : 'Direct Contacts'}
          </h4>
          <ul className="space-y-2.5">
            <li>
              <a href={`tel:${COFFEE_INFO.phone}`} className="inline-flex items-center gap-2 text-gray-400 hover:text-neon text-xs md:text-sm transition-colors duration-200 cursor-none">
                <Phone className="w-3.5 h-3.5 text-neon" />
                <span dir="ltr">{COFFEE_INFO.phoneFormatted}</span>
              </a>
            </li>
            <li className="text-gray-400 font-sans text-xs md:text-sm leading-relaxed max-w-xs">
              📍 {isAr ? COFFEE_INFO.addressAr : COFFEE_INFO.addressEn}
            </li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom segment */}
      <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-gray-650 font-sans text-[11px] text-gray-500">
          © 2026 AAJ Coffee — {isAr ? 'جميع الحقوق محفوظة' : 'All copy rights reserved. Created in Riyadh.'}
        </p>

        {/* Social Link widgets */}
        <div className="flex items-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 bg-white/5 hover:bg-neon border border-white/10 hover:border-neon text-gray-400 hover:text-[#060606] rounded-xl flex items-center justify-center transition-all duration-300 shadow-[0_0_12px_rgba(255,255,255,0.01)] cursor-none"
              title={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
