
import React from 'react';
import CalendarIcon from './icons/CalendarIcon';

interface HeroProps {
  onBookCallClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookCallClick }) => {

  const handleBookCall = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    onBookCallClick();
  };
  
  return (
    <section className="pt-24 md:pt-32 pb-16 px-4 md:px-8 hero-background-gradient overflow-hidden">
      <div className="max-w-6xl mx-auto w-full z-10">
        <div className="flex flex-col md:flex-row gap-x-12 items-center">

          {/* Block 1: Headline & Subheadline */}
          <div className="md:w-7/12 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl mb-6 font-heading font-extrabold tracking-tight text-[var(--color-text-dark)]">
              A rendszer, ami a háttérből támogat és elvezet a fenntartható csúcsteljesítményhez.
            </h1>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-body font-normal text-gray-700">
              Szabadíts fel mentális energiát arra, ami igazán számít. Hogy ne csak túléld, hanem valóban megéld a mindennapokat.
            </h2>
          </div>

          {/* Block 2: Testimonials */}
          <div className="md:w-5/12 mt-12 md:mt-0">
              <p className="text-lg text-gray-700 font-semibold mb-4 text-center font-heading">Akik már használják:</p>
              <div className="grid grid-cols-1 gap-4 max-w-sm mx-auto">
                <img src="https://i.imgur.com/3wkMY5Z.png" alt="Google vélemény 1" className="w-full h-auto rounded-lg shadow-md" />
                <img src="https://placehold.co/400x100/EEEEEE/333333?text=Review+2" alt="Google vélemény 2" className="w-full h-auto rounded-lg shadow-md" />
                <img src="https://placehold.co/400x100/EEEEEE/333333?text=Review+3" alt="Google vélemény 3" className="w-full h-auto rounded-lg shadow-md" />
              </div>
          </div>
        </div>

        {/* Block 3: CTA button */}
        <div className="text-center mt-16 w-full">
            <p className="mb-6 text-xl text-gray-700 max-w-3xl mx-auto font-body">
              Készen állsz arra, hogy a belső rendszereidet a legmagasabb szintre optimalizáld?
            </p>
            <button
              id="hero-cta"
              onClick={handleBookCall}
              className="cta-button inline-flex items-center justify-center py-5 px-12 rounded-xl text-[var(--color-text-dark)] font-extrabold text-lg sm:text-xl uppercase tracking-wider shadow-2xl space-x-3"
            >
              <CalendarIcon className="w-6 h-6" />
              <span>Kérem a Személyes Stratégiámat!</span>
            </button>
            <p className="mt-4 text-sm text-gray-500 font-body">Ingyenes, 45 perces, kötelezettség nélküli hívás.</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
