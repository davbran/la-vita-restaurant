import React from 'react';
import Introduction from '../components/home/Introduction';
import FeaturedDishes from '../components/home/FeaturedDishes';
import Testimonials from '../components/home/Testimonials';
import Gallery from '../components/home/Gallery';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-wall">
      {/* Hero Section */}
      <div className="relative h-[50vh] bg-wall">
       <div className="absolute inset-0">
         <img src="/images/more-dishes.jpg" alt="Hero" className="w-full h-full object-cover" />
        </div> 
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          {/* Logo as Main Heading */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl text-white mb-8 font-brand">La Dolce Vita</h1>
          </div>
          <p className="text-2xl md:text-3xl text-white mb-8 font-brand">
            Authentic Southern Italian Cuisine in Cardiff
          </p>
          <a 
            href="/menu" 
            className="inline-block bg-accent-400 hover:bg-accent-500 text-white text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all font-brand"
          >
            View Our Menu
          </a>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          <section className="mb-8">
            <Introduction />
          </section>
          <section className="mb-8">
            <FeaturedDishes />
          </section>
          <section className="mb-8">
            <Gallery />
          </section>
          <section className="mb-32">
            <Testimonials />
          </section>
        </div>
      </main>
    </div>
  );
};

export default Home; 