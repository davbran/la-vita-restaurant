import React, { useState, useEffect } from 'react';

const images = [
  '/images/hero-1.jpg',
  '/images/hero-2.jpg',
  '/images/hero-3.jpg',
];

const Hero: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[80vh] overflow-hidden">
      {/* Image Carousel */}
      <div className="absolute inset-0">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-primary-600 z-10" />
            <img
              src={image}
              alt={`Restaurant image ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-white text-center px-4">
        <h1 className="text-6xl md:text-7xl font-serif mb-4 italic">
          La Dolce Vita
        </h1>
        <p className="text-xl md:text-2xl mb-8 font-light">
          Authentic Southern Italian & Sicilian Cuisine
        </p>
        <div className="space-x-4">
          <a
            href="/menu"
            className="btn-primary rounded-full px-8 py-3 text-lg"
          >
            View Menu
          </a>
          <a
            href="/contact"
            className="bg-white/20 hover:bg-white/30 text-white px-8 py-3 rounded-full transition-colors text-lg"
          >
            Make a Reservation
          </a>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentImageIndex ? 'bg-coral' : 'bg-white/50'
            }`}
            onClick={() => setCurrentImageIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero; 