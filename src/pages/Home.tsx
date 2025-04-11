import React from 'react';
import Hero from '../components/home/Hero';
import Introduction from '../components/home/Introduction';
import FeaturedDishes from '../components/home/FeaturedDishes';
import Testimonials from '../components/home/Testimonials';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <div className="flex-grow">
        <Introduction />
        <FeaturedDishes />
        <Testimonials />
      </div>
    </div>
  );
};

export default Home; 