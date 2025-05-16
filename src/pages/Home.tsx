import React from 'react';
import Introduction from '../components/home/Introduction';
import FeaturedDishes from '../components/home/FeaturedDishes';
// import Testimonials from '../components/home/Testimonials';
import Gallery from '../components/home/Gallery';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-wall">
      {/* Hero Section */}
      <div className="relative h-[50vh] bg-wall">
        <div className="absolute inset-0">
          <img src="/images/more-dishes.jpg" alt="Hero" className="w-full h-full object-cover" />
          {/* Dark overlay for better text visibility */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div> 
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          {/* Logo as Main Heading */}
          <div className="mb-8">
            <img src="/logos/svg/logo-no-background.svg" alt="Logo" className="w-82 h-auto" />
          </div>
          <p className="text-2xl md:text-3xl text-white mb-8 font-brand drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            Authentic Southern Italian Cuisine in Cardiff
          </p>
          <a 
            href="/contact" 
            className="inline-block bg-accent-400 hover:bg-accent-500 text-white text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all font-brand"
          >
            Book a Table
          </a>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          <section className="mb-4">
            <Introduction />
          </section>
          <section className="mb-4">
            <FeaturedDishes />
          </section>
          <section className="mb-4">
            <Gallery />
          </section>
          {/* <section className="mb-32">
            <Testimonials />
          </section> */}
        </div>
      </main>
    </div>
  );
};

export default Home; 