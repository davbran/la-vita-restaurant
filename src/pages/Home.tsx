import React from 'react';
import Hero from '../components/home/Hero';
import Introduction from '../components/home/Introduction';
import FeaturedDishes from '../components/home/FeaturedDishes';
import Testimonials from '../components/home/Testimonials';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-wall">
      {/* Hero Section */}
      <div className="relative h-[50vh]">
        <div className="absolute inset-0 bg-primary-600">
          {/* Decorative Octopus SVG */}
          <div className="absolute inset-0 overflow-hidden">
            <img 
              src="/images/octopus.svg" 
              alt="" 
              className="absolute -right-24 top-1/2 transform -translate-y-1/2 text-white/10 w-[800px] opacity-10"
              aria-hidden="true"
            />
          </div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-6xl md:text-8xl font-serif text-white mb-6 drop-shadow-lg">
            La Dolce Vita
          </h1>
          <p className="text-2xl md:text-3xl text-white mb-8 font-light">
            Authentic Southern Italian Cuisine in Cardiff
          </p>
          <a 
            href="/menu" 
            className="inline-block bg-accent-400 hover:bg-accent-500 text-white text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            View Our Menu
          </a>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <section className="mb-4">
            <Introduction />
          </section>
          <section className="mb-4">
            <FeaturedDishes />
          </section>
          <section className="mb-48">
            <Testimonials />
          </section>
        </div>
      </main>
    </div>
  );
};

export default Home; 