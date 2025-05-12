import React, { useState } from 'react';

const galleryImages = [
  {
    id: 1,
    src: '/images/gallery/byo.jpg',
    alt: 'Arancini'
  },
  {
    id: 2, 
    src: '/images/gallery/gfree.jpg',
    alt: 'Pizza'
  },
  {
    id: 3,
    src: '/images/gallery/happyhour.jpg', 
    alt: 'Dessert'
  },
  {
    id: 4,
    src: '/images/gallery/italian-menu.svg',
    alt: 'Italian Menu'
  },
];

const Gallery: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === galleryImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? galleryImages.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="py-12 bg-wall">
      <div className="container mx-auto px-4">
        {/* <h2 className="text-2xl sm:text-3xl md:text-4xl font-brand font-semibold text-center mb-6 sm:mb-8 text-charcoal">
          What's on!
        </h2> */}

        <div className="relative max-w-md mx-auto">
          {/* Image Container */}
          <div className="relative rounded-lg overflow-hidden shadow-lg">
            <div className="aspect-w-4 aspect-h-3 sm:aspect-w-3 sm:aspect-h-2">
              <img
                src={galleryImages[currentIndex].src}
                alt={galleryImages[currentIndex].alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-charcoal rounded-full p-1.5 sm:p-2 shadow-lg transition-all"
            aria-label="Previous image"
          >
            <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-charcoal rounded-full p-1.5 sm:p-2 shadow-lg transition-all"
            aria-label="Next image"
          >
            <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-4">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? 'bg-primary-600 w-4' : 'bg-gray-300'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;

