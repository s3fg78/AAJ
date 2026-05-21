import { useState } from 'react';
import { motion } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag, Send, CreditCard, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  language: 'ar' | 'en';
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  language,
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const isAr = language === 'ar';
  
  // Form Client details
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [customNote, setCustomNote] = useState('');

  if (!isOpen) return null;

  // Pricing calculations
  const calculateItemPrice = (item: CartItem) => {
    let base = item.menuItem.price;
    // Add extra price for premium non-dairy milk choices
    if (item.customization.milk === 'oat' || item.customization.milk === 'almond') {
      base += 3;
    }
    return base * item.quantity;
  };

  const subtotal = cartItems.reduce((acc, item) => acc + calculateItemPrice(item), 0);
  const vat = subtotal * 0.15; // 15% Saudi Standard VAT
  const total = subtotal + vat;

  // Customization translator
  const getCustomizationSummary = (item: CartItem) => {
    const list: string[] = [];
    
    if (item.menuItem.category === 'coffee') {
      // Hot or Cold
      if (item.customization.temperature) {
        list.push(
          item.customization.temperature === 'iced'
            ? (isAr ? '❄️ مثلج' : '❄️ Iced')
            : (isAr ? '🔥 حار' : '🔥 Hot')
        );
      }
      
      // Milk choice
      if (item.customization.milk && item.customization.milk !== 'none') {
        const labels: Record<string, string> = {
          full: isAr ? 'حليب كامل الدسم' : 'Full Cream Milk',
          low: isAr ? 'حليب قليل الدسم' : 'Low Fat Milk',
          oat: isAr ? 'حليب شوفان (+3 ر.س)' : 'Oat Milk (+3 SAR)',
          almond: isAr ? 'حليب لوز (+3 ر.س)' : 'Almond Milk (+3 SAR)',
        };
        list.push(labels[item.customization.milk]);
      }

      // Sweetness
      if (item.customization.sweetness) {
        const labels: Record<string, string> = {
          none: isAr ? 'بدون سكر' : 'Unsweetened',
          low: isAr ? 'سكر خفيف' : 'Light Sweet',
          medium: isAr ? 'سكر طبيعي' : 'Classic Sweet',
          high: isAr ? 'حلا زائد' : 'Extra Sweet',
        };
        list.push(labels[item.customization.sweetness]);
      }
    } else {
      list.push(isAr ? 'تقديم طازج' : 'Served fresh');
    }

    return list.join(' · ');
  };

  const handleSendWhatsAppOrder = () => {
    if (!clientName.trim()) {
      alert(isAr ? 'فضلاً، اكتب اسمك لتجهيز كيس الطلب مسبقاً.' : 'Please enter your name to prepare the takeaway bag.');
      return;
    }

    // Build the beautiful text message block
    let orderDetailsText = isAr 
      ? `*طلب جديد مسبق الدفع (تيك اواي) ☕️⚡️*\n\n`
      : `*NEW PRE-ORDER (TAKEAWAY - AAJ COFFEE) ☕️⚡️*\n\n`;

    orderDetailsText += isAr 
      ? `*الاسم المتصل:* ${clientName}\n*الجوال:* ${clientPhone || 'غير لافت'}\n\n`
      : `*Customer Name:* ${clientName}\n*Hotline Phone:* ${clientPhone || 'Not specified'}\n\n`;

    orderDetailsText += isAr ? `*— قائمة المشروبات والمخبوزات —*\n` : `*— Ordered Items —*\n`;
    
    cartItems.forEach((item, idx) => {
      const customs = getCustomizationSummary(item);
      orderDetailsText += `${idx + 1}. *${isAr ? item.menuItem.nameAr : item.menuItem.nameEn}* × ${item.quantity}\n`;
      if (customs) {
        orderDetailsText += `   _[${customs}]_\n`;
      }
      orderDetailsText += `   _${isAr ? 'السعر' : 'Price'}: ${calculateItemPrice(item)} ${isAr ? 'ريال' : 'SAR'}_\n\n`;
    });

    if (customNote.trim()) {
      orderDetailsText += isAr 
        ? `*📝 الملاحظة الخاصة:* ${customNote}\n\n`
        : `*📝 Custom Notes:* ${customNote}\n\n`;
    }

    orderDetailsText += isAr 
      ? `*💵 حساب الفاتورة (شامل ضريبة 15%):* ${total.toFixed(2)} ريال سعودي\n`
      : `*💵 Total Account (Including 15% VAT):* ${total.toFixed(2)} SAR\n`;

    orderDetailsText += isAr 
      ? `\n_سأصل للاستلام عدا دقيقة أو خمسة دقائق، شكراً لكم 🚗_`
      : `\n_I will arrive for pick-up in about 5 minutes, thank you! 🚗_`;

    // Open WhatsApp deep link
    const waUrl = `https://wa.me/966567658198?text=${encodeURIComponent(orderDetailsText)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-100 flex justify-end">
      {/* Black backdrop shadow fade */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#060606]/85 backdrop-blur-sm"
      />

      {/* Cart Slider Box */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="relative bg-black-2 border-r border-white/5 w-full max-w-md h-full flex flex-col justify-between shadow-[0_0_50px_rgba(0,0,0,0.8)] z-10"
      >
        {/* Header Block */}
        <div className="p-6 bg-black-3 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-neon/10 border border-neon/30 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-neon" />
            </div>
            <div className="text-right">
              <h3 className="text-white font-display font-black text-lg">
                {isAr ? 'كيس طلباتك' : 'Your Order Bag'}
              </h3>
              <p className="text-gray-500 font-sans text-xs">
                {cartItems.length} {isAr ? 'أصناف مختارة' : 'selected items'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="h-9 w-9 bg-white/5 hover:bg-neon border border-white/10 hover:border-neon text-white hover:text-black-1 rounded-full flex items-center justify-center cursor-none transition-all duration-300 select-none text-sm"
          >
            ✕
          </button>
        </div>

        {/* Content list block */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-right">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="h-16 w-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 mb-4 animate-pulse">
                <ShoppingBag className="w-6 h-6 text-gray-500" />
              </div>
              <h4 className="text-gray-400 font-display font-medium text-sm mb-1">
                {isAr ? 'كيس التسوق فارغ حالياً' : 'Your carry bag is empty'}
              </h4>
              <p className="text-gray-600 font-sans text-xs max-w-xs">
                {isAr ? 'اختر أكواب القهوة والحلى الفخم من القائمة وأبدع في التعديل' : 'Go back to our fine menu and design your customizable espresso.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-black-3 border border-white/5 rounded-xl p-4 flex flex-col gap-3 group relative hover:border-neon/15 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    {/* Media */}
                    <img
                      src={item.menuItem.image}
                      alt={item.menuItem.nameAr}
                      className="h-14 w-14 rounded-lg object-cover bg-black-1 shrink-0"
                      referrerPolicy="no-referrer"
                    />

                    {/* Metadata text */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-white font-display font-bold text-sm truncate">
                          {isAr ? item.menuItem.nameAr : item.menuItem.nameEn}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-gray-600 hover:text-red-500 transition-colors duration-200 cursor-none p-1 shrink-0"
                          title={isAr ? 'حذف' : 'Remove item'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Options info list */}
                      <p className="text-gray-500 font-sans text-[10px] leading-relaxed mt-1">
                        {getCustomizationSummary(item)}
                      </p>
                    </div>
                  </div>

                  {/* Quantity and dynamic calculative pricing row */}
                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    {/* Incrementor */}
                    <div className="flex items-center bg-black-1 border border-white/10 rounded-lg overflow-hidden h-7">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="px-2.5 hover:bg-white/5 text-gray-400 hover:text-white transition-colors cursor-none h-full"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-white font-mono text-xs font-bold leading-none">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="px-2.5 hover:bg-white/5 text-gray-400 hover:text-white transition-colors cursor-none h-full"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Cost */}
                    <span className="text-neon font-display font-black text-sm tracking-wide">
                      {calculateItemPrice(item)} {isAr ? 'ر.س' : 'SAR'}
                    </span>
                  </div>
                </div>
              ))}

              {/* Clear button */}
              <button
                onClick={onClearCart}
                className="text-gray-500 hover:text-white font-sans text-xs flex items-center gap-1.5 cursor-none transition-colors duration-200 mr-auto select-none"
              >
                <span>{isAr ? 'إفراغ الكيس بالكامل' : 'Clear order bag'}</span>
              </button>

              {/* Client detailed Form inputs */}
              <div className="border-t border-white/5 pt-6 mt-6 space-y-4">
                <span className="text-white font-display font-bold text-xs block mb-2">
                  👤 {isAr ? 'بيانات الاستلام والتسليم' : 'Takeaway Recipient Info'}
                </span>

                <div>
                  <label className="text-gray-500 font-sans text-[10px] block mb-1">
                    {isAr ? '* الاسم لتسجيل الكيس' : '* Pickup Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder={isAr ? 'مثال: محمد العتيبي' : 'e.g. Abdullah'}
                    className="w-full bg-black-1 border border-white/5 focus:border-neon focus:ring-1 focus:ring-neon text-white rounded-lg px-4 py-2.5 font-sans text-xs outline-none transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="text-gray-500 font-sans text-[10px] block mb-1">
                    {isAr ? 'رقم جوال للتواصل (اختياري)' : 'Contact Mobile (Optional)'}
                  </label>
                  <input
                    type="tel"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="e.g. +966 5x xxx xxxx"
                    className="w-full bg-black-1 border border-white/5 focus:border-neon focus:ring-1 focus:ring-neon text-white rounded-lg px-4 py-2.5 font-sans text-xs outline-none transition-all duration-300 block text-left"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="text-gray-500 font-sans text-[10px] block mb-1">
                    {isAr ? 'ملاحظة خاصة للباريستا' : 'Special Notes for Barista'}
                  </label>
                  <textarea
                    rows={2}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder={isAr ? 'مثال: لاتيه حار جداً، أو رغوة زائدة...' : 'e.g. Extra hot double shot...'}
                    className="w-full bg-black-1 border border-white/5 focus:border-neon focus:ring-1 focus:ring-neon text-white rounded-lg px-4 py-2.5 font-sans text-xs outline-none transition-all duration-300 resize-none h-16"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Pricing calculations and CTA send button */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-black-3 border-t border-white/5 space-y-4">
            <div className="space-y-2 text-right">
              {/* Subtotal */}
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{isAr ? 'حساب الطلبات' : 'Items Total'}</span>
                <span className="font-mono">{subtotal.toFixed(2)} {isAr ? 'ر.س' : 'SAR'}</span>
              </div>
              {/* VAT */}
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{isAr ? 'ضريبة القيمة المضافة لسلعة البن 15%' : 'Saudi VAT 15%'}</span>
                <span className="font-mono">{vat.toFixed(2)} {isAr ? 'ر.س' : 'SAR'}</span>
              </div>
              {/* Total */}
              <div className="flex items-center justify-between text-sm text-white pt-2 border-t border-white/5">
                <span className="font-bold">{isAr ? 'الإجمالي الكلي شامل الضريبة' : 'Total (VAT Incl.)'}</span>
                <span className="text-neon font-display font-black text-xl text-neon-glow">
                  {total.toFixed(2)} {isAr ? 'ريال' : 'SAR'}
                </span>
              </div>
            </div>

            {/* Submit to WhatsApp Button */}
            <button
              onClick={handleSendWhatsAppOrder}
              disabled={clientName.trim() === ''}
              className={`w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-sans font-black text-xs md:text-sm tracking-wide transition-all duration-350 transform shadow-[0_0_20px_rgba(57,255,20,0.15)] cursor-none ${
                clientName.trim() !== ''
                  ? 'bg-neon hover:bg-black-1 text-[#060606] hover:text-neon border border-neon hover:shadow-[0_0_30px_rgba(57,255,20,0.4)] hover:-translate-y-0.5'
                  : 'bg-white/5 text-gray-500 border border-white/5 cursor-not-allowed shadow-none'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>{isAr ? 'إرسال وحجز تيك اواي عبر WhatsApp ⚡' : 'Reserve & Order via WhatsApp ⚡'}</span>
            </button>
            
            <p className="text-[10px] text-gray-500 text-center select-none font-sans leading-none">
              ⚠️ {isAr ? 'تنويه: سيتم الدفع كاش أو شبكة مدى/فيزا وتسلّم الكيس عند الوصول' : 'Note: Pay at checkout using Cash, Visa, or Mada upon pickup.'}
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
