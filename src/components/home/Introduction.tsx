import React from 'react';

const Introduction: React.FC = () => {
  return (
    <section className="py-20 bg-sand">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center bg-white/80 backdrop-blur-sm rounded-2xl p-6 sm:p-10 shadow-lg">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-brand mb-4 sm:mb-6 text-charcoal">
            Benvenuti a La Dolce Vita
          </h2>
          <p className="text-base sm:text-lg mb-4 sm:mb-6 text-charcoal/80 leading-relaxed">
            Experience the authentic flavors of Southern Italy and Sicily, where traditional recipes 
            meet modern culinary excellence. Our passionate chefs bring generations of family recipes 
            to life, using only the finest ingredients sourced locally and from Italy.
          </p>
          <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed">
            From handmade pasta to wood-fired pizzas, from fresh seafood to traditional desserts, 
            every dish tells a story of heritage and passion for authentic Italian cuisine.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Introduction; 