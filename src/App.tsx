import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import MenuSection from './components/MenuSection';
import TakeawaySection from './components/TakeawaySection';
import AtmosphereGallery from './components/AtmosphereGallery';
import LocationAndMap from './components/LocationAndMap';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import CursorEffect from './components/CursorEffect';
import { CartItem, MenuItem, CustomizationOptions } from './types';

export default function App() {
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Initialize language direction correctly on load
  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
  }, []);

  // State calculations
  const totalCartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  const handleAddToCart = (
    menuItem: MenuItem,
    quantity: number,
    customization: CustomizationOptions
  ) => {
    // Generate an ID incorporating physical choices to represent a unique line item
    const customId = `${menuItem.id}-${customization.temperature || 'hot'}-${customization.milk || 'none'}-${customization.sweetness || 'medium'}`;

    setCartItems((prevItems) => {
      const exists = prevItems.find((item) => item.id === customId);
      if (exists) {
        return prevItems.map((item) =>
          item.id === customId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prevItems,
        {
          id: customId,
          menuItem,
          quantity,
          customization,
        },
      ];
    });
  };

  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (newQty < 1) {
      handleRemoveItem(id);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-[#060606] text-white font-sans selection:bg-neon selection:text-[#060606] noise-overlay relative">
      {/* High aesthetic visual follower cursors */}
      <CursorEffect />

      {/* Embedded Sticky Header */}
      <Navbar
        language={language}
        setLanguage={setLanguage}
        cartCount={totalCartCount}
        onCartOpen={() => setIsCartOpen(true)}
      />

      {/* Main landing sections */}
      <main className="relative">
        <Hero language={language} />
        <Stats language={language} />
        <MenuSection language={language} onAddToCart={handleAddToCart} />
        <TakeawaySection language={language} />
        <AtmosphereGallery language={language} />
        <LocationAndMap language={language} />
      </main>

      {/* Drawer slide cart item checkout orders */}
      <AnimatePresence>
        {isCartOpen && (
          <CartDrawer
            language={language}
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />
        )}
      </AnimatePresence>

      {/* Embedded Footer */}
      <Footer language={language} />
    </div>
  );
}
