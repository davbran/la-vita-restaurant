import React from 'react';

interface Dish {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
}

const featuredDishes: Dish[] = [
  {
    id: 1,
    name: 'Arancini',
    description: 'Traditional Sicilian arancini with mozzarella, parmesan, and breadcrumbs',
    price: '£8.50',
    image: '/images/dishes/arancini.jpg',
    category: 'Primi',
  },
  {
    id: 2,
    name: 'Pizza Napoletana',
    description: 'Traditional pizza with mozzarella, tomatoes, anchovies and oregano',
    price: '£12.50',
    image: '/images/dishes/pizza.jpg',
    category: 'Secondi',
  },
  {
    id: 3,
    name: 'Cannoli Siciliani',
    description: 'Crispy pastry tubes filled with sweet ricotta cream',
    price: '£8.50',
    image: '/images/dishes/cannoli.avif',
    category: 'Dolci',
  },
];

const FeaturedDishes: React.FC = () => {
  return (
    <section className="py-20 bg-wall">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-brand font-semibold text-center mb-8 sm:mb-12 text-charcoal">
          I Nostri Piatti
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredDishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform"
            >
              <div className="h-48 sm:h-56 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg sm:text-xl font-brand text-charcoal">{dish.name}</h3>
                  <span className="text-coral font-medium">{dish.price}</span>
                </div>
                <p className="text-sm sm:text-base text-charcoal/80 mb-4 leading-relaxed">{dish.description}</p>
                <span className="tag tag-category rounded-full px-3 sm:px-4 py-1 text-xs sm:text-sm">
                  {dish.category}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8 sm:mt-12">
          <a
            href="/menu"
            className="btn-primary rounded-full px-6 sm:px-8 py-2 sm:py-3 text-base sm:text-lg inline-block font-brand"
          >
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDishes; 