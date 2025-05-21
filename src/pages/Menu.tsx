import React, { useEffect } from 'react';
import ReservationButton from '../components/ReservationButton';
const Menu: React.FC = () => {
  useEffect(() => {
    // Load GloriaFood script
    const script = document.createElement('script');
    script.src = 'https://www.fbgcdn.com/embedder/js/ewm2.js';
    script.defer = true;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on component unmount
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-wall">
      {/* Hero Section */}
      <div className="relative h-[30vh]">
        <div className="absolute inset-0 bg-primary-600 z-0">
          {/* Decorative Swordfish SVG */}
          <div className="absolute inset-0">
            <img 
              src="/images/swordfish.svg" 
              alt="" 
              className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-white/10 w-3/4 opacity-10"
              aria-hidden="true"
            />
          </div>
        </div>
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-5xl md:text-7xl font-brand text-white text-center px-4 font-bold drop-shadow-lg">
            Our Menu
          </h1>
        </div>
      </div>

      {/* Menu Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Menu Introduction */}
          <div className="text-center mb-12">
            <p className="text-lg text-charcoal/80">
              Our menu celebrates the rich flavors of Southern Italy, featuring traditional recipes 
              passed down through generations. Each dish is prepared with authentic ingredients 
              and served with love.
            </p>
          </div>

          {/* Reservation Button */}
          <ReservationButton />

          {/* Embedded Menu */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-primary-100">
            <iframe
              src="https://docs.google.com/document/d/e/2PACX-1vSY9iMYrnP07l5Rri5RnVCnMYKQHbmN9T2o6XPym4TIiD1pN_o_tvMydmANEuvi3_KWpLJvXTGZLZF3/pub?embedded=true"
              className="w-full h-[800px] border-0"
              title="La Dolce Vita Menu"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu; 