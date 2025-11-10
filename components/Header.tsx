
import React, { useState, useEffect, useRef } from 'react';

interface HeaderProps {
  onBookCallClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onBookCallClick }) => {
  // Start with the button hidden, assuming a CTA is visible on load. Prevents "pop".
  const [isTargetVisible, setIsTargetVisible] = useState(true);
  const visibleTargetsRef = useRef(new Set());

  useEffect(() => {
    // Delay execution to ensure target elements and header are mounted and have dimensions.
    const timer = setTimeout(() => {
      const targets = document.querySelectorAll('#hero-cta, #final-cta');
      const headerEl = document.querySelector('header');
      
      if (targets.length === 0 || !headerEl) return;
      
      const headerHeight = headerEl.offsetHeight;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            // A target is considered "visible" if it's 100% inside the intersection area.
            if (entry.intersectionRatio >= 1) {
              visibleTargetsRef.current.add(entry.target);
            } else {
              visibleTargetsRef.current.delete(entry.target);
            }
          });
          // If the set has any targets, it means at least one is fully visible.
          setIsTargetVisible(visibleTargetsRef.current.size > 0);
        },
        {
          root: null, // viewport
          // Shrink the viewport from the top by the header's height.
          rootMargin: `-${headerHeight}px 0px 0px 0px`,
          // This threshold is key: it triggers exactly when an element
          // becomes 100% visible or stops being 100% visible.
          threshold: 1.0,
        }
      );

      targets.forEach(target => observer.observe(target));

      return () => {
        targets.forEach(target => observer.unobserve(target));
      };
    }, 100);

    return () => clearTimeout(timer);
  }, []);
  
  const handleBookCall = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    onBookCallClick();
  };

  return (
    <header className="w-full py-4 px-4 md:px-8 fixed top-0 z-50 bg-gray-100/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <span className="text-xl font-bold font-heading tracking-wider text-[var(--color-accent)]">
          Habityield.
        </span>
        <button
          onClick={handleBookCall}
          className={`py-2 px-5 rounded-full bg-[var(--color-grad-1)] text-[var(--color-text-dark)] font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:opacity-80 ${isTargetVisible ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}
        >
          IDŐPONTFOGLALÁS
        </button>
      </div>
    </header>
  );
};

export default Header;
