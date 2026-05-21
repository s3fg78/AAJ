import { ShoppingBag, Languages, Phone, Coffee } from 'lucide-react';

interface NavbarProps {
  language: 'ar' | 'en';
  setLanguage: (lang: 'ar' | 'en') => void;
  cartCount: number;
  onCartOpen: () => void;
}

export default function Navbar({ language, setLanguage, cartCount, onCartOpen }: NavbarProps) {
  const isAr = language === 'ar';

  const navLinks = [
    { href: '#menu', labelAr: 'القائمة', labelEn: 'Menu' },
    { href: '#takeaway', labelAr: 'تيك اواي', labelEn: 'TakeAway' },
    { href: '#gallery', labelAr: 'الأجواء', labelEn: 'Vibe' },
    { href: '#location', labelAr: 'الموقع', labelEn: 'Location' },
  ];

  const handleLanguageToggle = () => {
    const newLang = isAr ? 'en' : 'ar';
    setLanguage(newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#060606]/90 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-16 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <div className="h-10 w-10 rounded-lg bg-neon/10 border border-neon/30 flex items-center justify-center group-hover:border-neon transition-all duration-300 shadow-[0_0_15px_rgba(57,255,20,0.1)]">
            <Coffee className="w-5 h-5 text-neon" />
          </div>
          <span className="font-display font-black text-2xl tracking-tight text-white group-hover:text-neon transition-colors duration-300">
            AAJ <span className="text-neon text-neon-glow">Coffee</span>
          </span>
        </a>

        {/* Navigation Links - Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-gray-400 font-medium text-sm hover:text-neon relative py-1 transition-colors duration-300 after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[1.5px] after:bg-neon after:transition-all after:duration-300 hover:after:w-full hover:after:left-0 text-neon-glow"
            >
              {isAr ? link.labelAr : link.labelEn}
            </a>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <button
            onClick={handleLanguageToggle}
            className="p-2 text-gray-400 hover:text-neon hover:bg-white/5 rounded-lg border border-transparent hover:border-white/10 transition-all duration-300 flex items-center gap-1 cursor-none text-xs"
            title={isAr ? 'Switch to English' : 'تحويل للغة العربية'}
          >
            <Languages className="w-4 h-4 text-neon" />
            <span className="font-mono">{isAr ? 'EN' : 'العربية'}</span>
          </button>

          {/* Cart Trigger Button */}
          <button
            onClick={onCartOpen}
            className="relative p-2.5 bg-white/5 hover:bg-neon/10 border border-white/10 hover:border-neon/40 text-white hover:text-neon rounded-lg transition-all duration-300 cursor-none flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.02)]"
          >
            <ShoppingBag className="w-4.5 h-4.5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-neon text-[#060606] font-display font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-bounce shadow-[0_0_10px_#39FF14]">
                {cartCount}
              </span>
            )}
          </button>

          {/* Dial Call Button */}
          <a
            href="tel:+966567658198"
            className="hidden sm:flex items-center gap-2 bg-neon hover:bg-black-1 text-[#060606] hover:text-neon border border-neon hover:border-neon py-2 px-5 rounded-lg font-sans font-bold text-sm tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(57,255,20,0.3)] cursor-none hover:shadow-[0_0_35px_rgba(57,255,20,0.5)] transform hover:-translate-y-[2px]"
          >
            <Phone className="w-4 h-4 animate-pulse" />
            <span>{isAr ? 'صوت عذب' : 'Dial Now'}</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
