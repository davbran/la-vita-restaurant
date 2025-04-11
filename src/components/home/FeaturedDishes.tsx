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
    name: 'Pasta alla Norma',
    description: 'Traditional Sicilian pasta with eggplant, tomatoes, and ricotta salata',
    price: '£14.50',
    image: '/images/dishes/pasta-norma.jpg',
    category: 'Primi',
  },
  {
    id: 2,
    name: 'Involtini di Pesce Spada',
    description: 'Sicilian swordfish rolls with breadcrumbs, capers, and raisins',
    price: '£16.50',
    image: '/images/dishes/swordfish-rolls.jpg',
    category: 'Secondi',
  },
  {
    id: 3,
    name: 'Cannoli Siciliani',
    description: 'Crispy pastry tubes filled with sweet ricotta cream',
    price: '£8.50',
    image: '/images/dishes/cannoli.jpg',
    category: 'Dolci',
  },
];

const FeaturedDishes: React.FC = () => {
  return (
    <section className="py-20 bg-wall">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif font-semibold text-center mb-12 text-charcoal ">
          I Nostri Piatti
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-serif text-charcoal">{dish.name}</h3>
                  <span className="text-coral font-medium">{dish.price}</span>
                </div>
                <p className="text-charcoal/80 mb-4 leading-relaxed">{dish.description}</p>
                <span className="tag tag-category rounded-full px-4 py-1 text-sm">
                  {dish.category}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a
            href="/menu"
            className="btn-primary rounded-full px-8 py-3 text-lg inline-block"
          >
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDishes; 