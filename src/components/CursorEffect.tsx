import { useEffect, useState } from 'react';

export default function CursorEffect() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [ringPosition, setRingPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Check if device supports touch
    const checkDevice = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(hasTouch);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Setup listener for clickable elements to scale cursor
    const handleInteractEnter = () => setIsHovered(true);
    const handleInteractLeave = () => setIsHovered(false);

    const updateInteractions = () => {
      const interactives = document.querySelectorAll('a, button, select, input, [role="button"]');
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', handleInteractEnter);
        el.addEventListener('mouseleave', handleInteractLeave);
      });
    };

    // Initial update
    updateInteractions();

    // Create mutation observer to update on dynamic content changes
    const observer = new MutationObserver(updateInteractions);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, [isMobile]);

  // Handle smooth ring follow latency
  useEffect(() => {
    if (isMobile) return;

    let frameId: number;
    const animateRing = () => {
      setRingPosition((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.16,
          y: prev.y + dy * 0.16,
        };
      });
      frameId = requestAnimationFrame(animateRing);
    };

    frameId = requestAnimationFrame(animateRing);
    return () => cancelAnimationFrame(frameId);
  }, [position, isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Tiny solid neon green cursor center dot */}
      <div
        id="cursor-dot"
        className="pointer-events-none fixed z-9999 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon transition-transform duration-150 ease-out shadow-[0_0_12px_#39FF14,0_0_24px_rgba(57,255,20,0.4)]"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isHovered ? 1.5 : 1})`,
        }}
      />
      {/* Outer follow ring */}
      <div
        id="cursor-ring"
        className="pointer-events-none fixed z-9998 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-neon transition-all duration-75 ease-out opacity-65"
        style={{
          left: `${ringPosition.x}px`,
          top: `${ringPosition.y}px`,
          transform: `translate(-50%, -50%) scale(${isHovered ? 1.4 : 1})`,
          borderColor: isHovered ? 'rgba(57, 255, 20, 0.95)' : 'rgba(57, 255, 20, 0.5)',
          boxShadow: isHovered ? '0 0 15px rgba(57, 255, 20, 0.3)' : 'none',
        }}
      />
    </>
  );
}
