import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Sparkles, Check, Coffee, Snowflake, Flame } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem, CustomizationOptions } from '../types';

interface MenuSectionProps {
  language: 'ar' | 'en';
  onAddToCart: (item: MenuItem, quantity: number, customization: CustomizationOptions) => void;
}

export default function MenuSection({ language, onAddToCart }: MenuSectionProps) {
  const isAr = language === 'ar';
  const [activeCategory, setActiveCategory] = useState<'all' | 'coffee' | 'sweets'>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  
  // Customization local state
  const [milk, setMilk] = useState<'full' | 'low' | 'oat' | 'almond' | 'none'>('none');
  const [sweetness, setSweetness] = useState<'none' | 'low' | 'medium' | 'high'>('medium');
  const [temperature, setTemperature] = useState<'hot' | 'iced'>('hot');
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const filteredItems = MENU_ITEMS.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  const handleOpenCustomize = (item: MenuItem) => {
    setSelectedItem(item);
    // Reset options
    setMilk('none');
    setSweetness('medium');
    setTemperature(item.id.includes('cold') || item.id.includes('iced') ? 'iced' : 'hot');
  };

  const handleQuickAdd = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    // Quick Add defaults
    const defaultCustomOptions: CustomizationOptions = {
      milk: 'none',
      sweetness: 'medium',
      temperature: item.id.includes('cold') || item.id.includes('iced') ? 'iced' : 'hot'
    };
    onAddToCart(item, 1, defaultCustomOptions);
    triggerAddedFeedback(item.id);
  };

  const handleAddWithCustomization = () => {
    if (!selectedItem) return;
    onAddToCart(selectedItem, 1, { milk, sweetness, temperature });
    triggerAddedFeedback(selectedItem.id);
    setSelectedItem(null);
  };

  const triggerAddedFeedback = (id: string) => {
    setAddedItemIds((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [id]: false }));
    }, 1500);
  };

  const categories = [
    { id: 'all', labelAr: 'الكل', labelEn: 'All' },
    { id: 'coffee', labelAr: 'قهوة مختصة', labelEn: 'Specialty Coffee' },
    { id: 'sweets', labelAr: 'حلويات فاخرة', labelEn: 'Premium Sweets' },
  ];

  const getMilkLabel = (opt: string) => {
    switch (opt) {
      case 'full': return isAr ? 'حليب كامل الدسم' : 'Full Fat Milk';
      case 'low': return isAr ? 'حليب قليل الدسم' : 'Low Fat Milk';
      case 'oat': return isAr ? 'حليب شوفان' : 'Oat Milk (+SAR 3)';
      case 'almond': return isAr ? 'حليب لوز' : 'Almond Milk (+SAR 3)';
      default: return isAr ? 'بدون حليب إضافي' : 'No Extra Milk';
    }
  };

  const getSweetnessLabel = (opt: string) => {
    switch (opt) {
      case 'none': return isAr ? 'بدون سكر' : 'Unsweetened';
      case 'low': return isAr ? 'سكر خفيف' : 'Light Sweetness';
      case 'medium': return isAr ? 'طبيعي ومثالي' : 'Classic Sweetness';
      case 'high': return isAr ? 'حلا زائد' : 'Extra Sweet';
      default: return '';
    }
  };

  return (
    <section id="menu" className="bg-black-2 py-24 px-6 md:px-16 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="text-right">
            <span className="text-neon text-xs font-black tracking-widest uppercase block mb-3">
              {isAr ? '— قائمتنا الفريدة' : '— Our Exquisite Selection'}
            </span>
            <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight">
              {isAr ? 'اكتشف روعة نكهاتنا' : 'Embark On Sweet Flavors'}
            </h2>
            <div className="w-16 h-1.5 bg-neon shadow-[0_0_15px_#39FF14] rounded-full mt-4" />
          </div>

          {/* Filtering tabs */}
          <div className="flex bg-[#060606] border border-white/10 rounded-xl p-1.5 self-start">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`py-2 px-5 rounded-lg text-xs md:text-sm font-sans font-bold transition-all duration-300 cursor-none ${
                  activeCategory === cat.id
                    ? 'bg-neon text-[#060606] shadow-[0_0_15px_rgba(57,255,20,0.25)]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {isAr ? cat.labelAr : cat.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isAdded = addedItemIds[item.id];
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  onClick={() => handleOpenCustomize(item)}
                  className="group bg-black-3 border border-white/5 hover:border-neon/30 rounded-2xl overflow-hidden transition-all duration-400 cursor-none flex flex-col justify-between shadow-[0_15px_30px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_45px_rgba(57,255,20,0.06)] hover:-translate-y-1.5"
                >
                  {/* Media Wrapper */}
                  <div className="relative h-48 overflow-hidden aspect-video">
                    <img
                      src={item.image}
                      alt={isAr ? item.nameAr : item.nameEn}
                      className="w-full h-full object-cover filter brightness-[85%] group-hover:brightness-95 group-hover:scale-105 transition-all duration-700 ease-out grayscale-[10%]"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient overlap */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black-3 via-transparent to-transparent opacity-60" />

                    {/* Badge */}
                    {(item.badgeAr || item.isPopular || item.isNew) && (
                      <span className="absolute top-4 right-4 bg-neon text-[#060606] font-display font-black text-[10px] px-3 py-1 rounded-full shadow-[0_0_12px_rgba(57,255,20,0.5)] flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5" />
                        {isAr ? item.badgeAr || (item.isPopular ? 'مميز' : 'جديد') : item.badgeEn || (item.isPopular ? 'Best Seller' : 'New')}
                      </span>
                    )}
                  </div>

                  {/* Info Wrapper */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-medium text-lg text-white mb-2 group-hover:text-neon transition-colors duration-300">
                        {isAr ? item.nameAr : item.nameEn}
                      </h3>
                      <p className="text-gray-400 font-sans text-xs line-clamp-2 leading-relaxed mb-4">
                        {isAr ? item.descriptionAr : item.descriptionEn}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <div className="flex flex-col">
                        <span className="text-neon font-display font-black text-lg text-neon-glow leading-none">
                          {item.price}
                          <span className="text-xs font-sans text-gray-500 font-medium mr-1 select-none">
                            {isAr ? 'ريال' : 'SAR'}
                          </span>
                        </span>
                        {item.category === 'coffee' && (
                          <span className="text-[10px] text-gray-500 font-sans mt-1">
                            {isAr ? 'حسب الرغبة وكستمايز' : 'Customizable'}
                          </span>
                        )}
                      </div>

                      {/* Add Button */}
                      <button
                        onClick={(e) => handleQuickAdd(item, e)}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform active:scale-90 shadow-[0_0_10px_rgba(255,255,255,0.02)] cursor-none ${
                          isAdded
                            ? 'bg-neon border border-neon text-[#060606]'
                            : 'bg-white/5 border border-white/10 hover:border-neon hover:bg-neon/10 text-white hover:text-neon'
                        }`}
                        title={isAr ? 'إضافة سريعة' : 'Quick Add'}
                      >
                        {isAdded ? (
                          <Check className="w-5 h-5 animate-pulse" />
                        ) : (
                          <Plus className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Customization Dialog Modal Modal */}
        <AnimatePresence>
          {selectedItem && (
            <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedItem(null)}
                className="absolute inset-0 bg-[#060606]/85 backdrop-blur-sm"
              />

              {/* Main Dialog Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className="relative bg-black-3 border border-white/10 rounded-2xl w-full max-w-lg overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.8)] z-10 flex flex-col"
              >
                {/* Header Picture */}
                <div className="relative h-40">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.nameAr}
                    className="w-full h-full object-cover brightness-75"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black-3 to-transparent" />
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-4 left-4 h-8 w-8 bg-black/60 hover:bg-black text-white hover:text-neon rounded-full flex items-center justify-center border border-white/10 cursor-none"
                  >
                    ✕
                  </button>
                  <div className="absolute bottom-4 right-6 left-6 text-right">
                    <span className="text-neon font-display font-medium text-xs tracking-wider uppercase mb-1 block">
                      {selectedItem.category === 'coffee' ? (isAr ? 'تخصيص كوب قهوتك' : 'Customize Brew') : (isAr ? 'تنسيق الحلا الفاخر' : 'Premium Bakery Options')}
                    </span>
                    <h3 className="font-display font-black text-xl text-white">
                      {isAr ? selectedItem.nameAr : selectedItem.nameEn}
                    </h3>
                  </div>
                </div>

                {/* Scroller Area */}
                <div className="p-6 overflow-y-auto max-h-[60vh] text-right">
                  <p className="text-gray-400 font-sans text-xs leading-relaxed mb-6">
                    {isAr ? selectedItem.descriptionAr : selectedItem.descriptionEn}
                  </p>

                  {/* Hot or Iced style - only for cold brews or specific items */}
                  {selectedItem.category === 'coffee' && (
                    <div className="mb-6">
                      <label className="text-white font-display font-bold text-sm block mb-3">
                        {isAr ? 'درجة الحرارة الممتعة' : 'Brew Temp Style'}
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setTemperature('hot')}
                          className={`py-2.5 px-4 rounded-xl border font-sans font-bold flex items-center justify-center gap-2 cursor-none text-xs md:text-sm transition-all duration-300 ${
                            temperature === 'hot'
                              ? 'bg-neon/10 border-neon text-neon shadow-[0_0_15px_rgba(57,255,20,0.1)]'
                              : 'bg-black-2 border-white/5 text-gray-400 hover:border-white/15'
                          }`}
                        >
                          <Flame className="w-4 h-4 text-neon" />
                          <span>{isAr ? 'حار ودافئ' : 'Hot Coffee'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setTemperature('iced')}
                          className={`py-2.5 px-4 rounded-xl border font-sans font-bold flex items-center justify-center gap-2 cursor-none text-xs md:text-sm transition-all duration-300 ${
                            temperature === 'iced'
                              ? 'bg-neon/10 border-neon text-neon shadow-[0_0_15px_rgba(57,255,20,0.1)]'
                              : 'bg-black-2 border-white/5 text-gray-400 hover:border-white/15'
                          }`}
                        >
                          <Snowflake className="w-4 h-4 text-neon animate-spin-slow" />
                          <span>{isAr ? 'مثلج منعش' : 'Iced Coffee'}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Milk Options */}
                  {selectedItem.category === 'coffee' && (
                    <div className="mb-6">
                      <label className="text-white font-display font-bold text-sm block mb-3">
                        {isAr ? 'نوع الحليب الإضافي' : 'Select Milk Preference'}
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {(['none', 'full', 'low', 'oat', 'almond'] as const).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setMilk(opt)}
                            className={`py-2 px-3 rounded-lg border font-sans text-xs transition-all duration-300 text-center cursor-none ${
                              milk === opt
                                ? 'bg-neon/10 border-neon text-neon font-black'
                                : 'bg-black-2 border-white/5 text-gray-400 hover:border-white/10'
                            }`}
                          >
                            {getMilkLabel(opt)}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Sweetness Selector */}
                  {selectedItem.category === 'coffee' && (
                    <div className="mb-6">
                      <label className="text-white font-display font-bold text-sm block mb-3">
                        {isAr ? 'درجة السكر (الحلا)' : 'Choose Sweetness Level'}
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {(['none', 'low', 'medium', 'high'] as const).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setSweetness(opt)}
                            className={`py-2 px-2.5 rounded-lg border font-sans text-xs transition-all duration-300 text-center cursor-none ${
                              sweetness === opt
                                ? 'bg-neon/10 border-neon text-neon font-black'
                                : 'bg-black-2 border-white/5 text-gray-400 hover:border-white/10'
                            }`}
                          >
                            {getSweetnessLabel(opt)}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Dessert Special Toast Disclaimer */}
                  {selectedItem.category === 'sweets' && (
                    <div className="p-4 bg-neon/5 border border-neon/15 rounded-xl text-right mb-6">
                      <span className="text-neon font-display font-bold text-xs block mb-1">
                        {isAr ? '✨ تفاصيل الحلا والتقديم' : '✨ Baking Details'}
                      </span>
                      <p className="text-gray-400 font-sans text-[11px] leading-relaxed">
                        {isAr
                          ? 'يُقدم الحلا طازجاً ودافئاً في عبوة أنيقة وصديقة للبيئة. يُرجى مراجعة الباريستا عند تسلّم الطلب في حال وجود أي حساسية غذائية (كاللاكتوز أو الجلوتين أو المكسرات).'
                          : 'Desserts are prepared freshly in eco-friendly wraps. Please notify our staff upon pick-up about any custom allergy requirements (gluten, lactose, nuts).'}
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer Controls */}
                <div className="p-6 bg-black-1 border-t border-white/5 flex items-center justify-between gap-4">
                  <div className="flex flex-col text-right">
                    <span className="text-gray-500 font-sans text-[11px] uppercase">
                      {isAr ? 'الإجمالي المقدر' : 'Estimated Total'}
                    </span>
                    <span className="text-neon font-display font-black text-2xl text-neon-glow leading-none mt-1">
                      {selectedItem.price + (['oat', 'almond'].includes(milk) ? 3 : 0)}
                      <span className="text-xs font-sans text-gray-400 font-medium mr-1 uppercase">
                        {isAr ? 'ريال' : 'SAR'}
                      </span>
                    </span>
                  </div>

                  <button
                    onClick={handleAddWithCustomization}
                    className="flex-1 bg-neon hover:bg-black-1 text-[#060606] hover:text-neon border border-neon py-3.5 px-6 rounded-xl font-sans font-black text-xs md:text-sm tracking-wide transition-all duration-300 shadow-[0_0_15px_rgba(57,255,20,0.25)] select-none cursor-none"
                  >
                    {isAr ? 'أضف كوبي السعيد للطلب' : 'Place order list'}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
