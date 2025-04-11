import React from 'react';

const Introduction: React.FC = () => {
  return (
    <section className="py-16 bg-cream/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-6 text-azure">
            Welcome to La Dolce Vita
          </h2>
          <p className="text-lg mb-6 text-azure/80">
            Experience the authentic flavors of Southern Italy and Sicily, where traditional recipes 
            meet modern culinary excellence. Our passionate chefs bring generations of family recipes 
            to life, using only the finest ingredients sourced locally and from Italy.
          </p>
          <p className="text-lg text-azure/80">
            From handmade pasta to wood-fired pizzas, from fresh seafood to traditional desserts, 
            every dish tells a story of heritage and passion for authentic Italian cuisine.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Introduction; 