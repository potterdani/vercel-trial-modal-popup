import React, { useEffect, useState, useRef } from 'react';
import CloseIcon from './icons/CloseIcon';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [isCalendlyInitialView, setIsCalendlyInitialView] = useState(true);
  const modalContentRef = useRef<HTMLDivElement>(null);

  // Load Calendly script and add event listener when modal is opened for the first time
  useEffect(() => {
    if (isOpen) {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);

      const handleCalendlyEvent = (e: MessageEvent) => {
        if (e.origin !== "https://calendly.com") return;
        if (e.data.event && e.data.event === 'calendly.date_and_time_submitted') {
          setIsCalendlyInitialView(false);
        }
      };

      window.addEventListener('message', handleCalendlyEvent);

      // Add event listener for Escape key
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      document.addEventListener('keydown', handleKeyDown);

      return () => {
        if (script.parentNode) {
          document.body.removeChild(script);
        }
        window.removeEventListener('message', handleCalendlyEvent);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);
  
  // Reset view state when modal is closed
  useEffect(() => {
      if (!isOpen) {
          // Add a small delay to prevent view reset before closing animation finishes
          setTimeout(() => {
              setIsCalendlyInitialView(true);
          }, 300);
      }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#5D6A5E] bg-opacity-70 backdrop-blur-sm transition-opacity duration-300"
      aria-labelledby="booking-modal-title"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        ref={modalContentRef}
        className="relative w-full max-w-4xl bg-transparent transition-all duration-300 ease-out m-4"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
        style={{ height: isCalendlyInitialView ? '650px' : '750px', maxHeight: '90vh' }}
      >
        <button
          onClick={onClose}
          className="absolute -top-2 -right-2 z-10 w-10 h-10 flex items-center justify-center bg-white rounded-full text-gray-600 hover:text-black hover:scale-110 transition-transform shadow-lg"
          aria-label="Close booking modal"
        >
          <CloseIcon className="w-6 h-6" />
        </button>
        <div
          className="calendly-inline-widget w-full h-full rounded-2xl overflow-hidden"
          data-url="https://calendly.com/dani-fazekas8/30min?hide_event_type_details=1&hide_gdpr_banner=1&background_color=f5f5f5&text_color=444444&primary_color=5d6a5e&embed_domain=1&embed_type=Inline"
        >
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <p className="font-heading animate-pulse">Loading booking calendar...</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
