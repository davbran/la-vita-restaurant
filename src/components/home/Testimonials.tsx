import React, { useState, useEffect } from 'react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  comment: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Maria Rossi',
    role: 'Food Critic',
    comment: "The most authentic Southern Italian cuisine I've had outside of Italy. The pasta is handmade daily, and the flavors are simply outstanding.",
    rating: 5,
  },
  {
    id: 2,
    name: 'James Wilson',
    role: 'Regular Customer',
    comment: 'La Dolce Vita has become our favorite restaurant. The atmosphere is warm and inviting, and the food is consistently excellent.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sophia Chen',
    role: 'Food Blogger',
    comment: 'The attention to detail in every dish is remarkable. You can taste the passion and tradition in every bite.',
    rating: 5,
  },
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <span
        key={index}
        className={`text-xl ${
          index < rating ? 'text-coral' : 'text-gray-300'
        }`}
      >
        ★
      </span>
    ));
  };

  return (
    <section className="py-20 bg-sand">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif text-center mb-12 text-charcoal italic">
          Cosa Dicono i Nostri Clienti
        </h2>
        <div className="max-w-3xl mx-auto">
          <div className="relative min-h-[300px] md:min-h-[250px]">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  index === currentIndex ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg h-full flex flex-col">
                  <div className="flex justify-center mb-4">
                    {renderStars(testimonial.rating)}
                  </div>
                  <p className="text-base md:text-lg text-charcoal/80 mb-6 text-center italic leading-relaxed flex-grow">
                    "{testimonial.comment}"
                  </p>
                  <div className="text-center">
                    <p className="font-serif text-charcoal text-lg">{testimonial.name}</p>
                    <p className="text-coral text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-coral' : 'bg-coral/30'
                }`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials; 