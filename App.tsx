import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Process from './components/Process';
import Founder from './components/Founder';
import FinalCTA from './components/FinalCTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

// Define Calendly on the window object to avoid TypeScript errors
declare global {
  interface Window {
    Calendly: any;
  }
}

const App: React.FC = () => {
  const calendlyUrl = 'https://calendly.com/dani-fazekas8/30min?hide_event_type_details=1&hide_gdpr_banner=1&background_color=f5f5f5&text_color=444444&primary_color=5d6a5e&embed_domain=1';

  const handleBookCall = () => {
    if (window.Calendly) {
      window.Calendly.showPopupWidget(calendlyUrl);
    }
  };

  return (
    <div className="bg-[var(--color-bg-light)]">
      <Header onBookCallClick={handleBookCall} />
      <main>
        <Hero onBookCallClick={handleBookCall} />
        <Problem />
        <Solution />
        <Process />
        <Founder />
        <FinalCTA onBookCallClick={handleBookCall} />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;