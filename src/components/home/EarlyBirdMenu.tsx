export default function EarlyBirdMenu() {
  return (
    <div className="min-h-screen bg-accent-200 p-5 flex items-center justify-center font-serif mt-8 rounded-2xl">
      <div className="bg-gradient-to-br from-accent-50 to-accent-100 border-4 border-accent-200 rounded-2xl p-10 max-w-2xl w-full shadow-2xl text-center">
        
        {/* Header */}
        <h1 className="text-primary-700 text-4xl font-bold tracking-widest mb-4 uppercase">
          Early Bird Set Menu
        </h1>
        <p className="text-primary-700 text-lg mb-5 font-medium">
          Tuesday - Thursday before 6:30pm
        </p>
        <p className="text-primary-700 text-xl font-bold mb-10 italic">
          2 courses for £17.95 | 3 courses for £22.95
        </p>

        {/* Starters Section */}
        <div className="text-gray-800 text-2xl font-bold mb-6 mt-9 uppercase tracking-wide italic">
          Starters
        </div>

        <div className="space-y-4 mb-8">
          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">
              Caprese <span className="text-primary-700 font-bold">(V)</span>
            </span>
            <span className="text-gray-600 text-sm ml-1">
              Fresh mozzarella, ripe tomatoes, basil, olive oil
            </span>
          </div>

          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">
              Bruschetta Pomodoro <span className="text-primary-700 font-bold">(VG)</span>
            </span>
            <span className="text-gray-600 text-sm ml-1">
              Toasted bread topped w/ tomatoes, garlic, basil
            </span>
          </div>

          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">
              Garlic Bread with Mozzarella <span className="text-primary-700 font-bold">(V)</span>
            </span>
          </div>

          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">Calamari</span>
            <span className="text-gray-600 text-sm ml-1">
              Fresh squid rings, lightly battered and fried
            </span>
          </div>

          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">Insalata-</span>
            <span className="text-gray-600 text-sm ml-1">
              Warm goats cheese salad with rocket & walnuts
            </span>
          </div>
        </div>

        {/* Mains Section */}
        <div className="text-gray-800 text-2xl font-bold mb-6 mt-9 uppercase tracking-wide italic">
          Mains
        </div>

        <div className="space-y-4 mb-8">
          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">
              Linguini con Funghi <span className="text-primary-700 font-bold">(V)</span>
            </span>
            <span className="text-gray-600 text-sm ml-1">w/ creamy mushroom sauce</span>
          </div>

          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">
              Rigatoni alla Norma <span className="text-primary-700 font-bold">(V)</span>
            </span>
            <span className="text-gray-600 text-sm ml-1">
              Aubergine, tomato sauce, ricotta salata
            </span>
          </div>

          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">
              Rigatoni Amatriciana
            </span>
            <span className="text-gray-600 text-sm ml-1">
              Crispy pancetta in a rich tomato sauce
            </span>
          </div>

          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">
              Rigatoni Salsiccia
            </span>
            <span className="text-gray-600 text-sm ml-1">
              w/ Italian sausage, spicy nduja in a creamy sauce
            </span>
          </div>

          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">Pizza Romana</span>
            <span className="text-gray-600 text-sm ml-1">
              Tomato, mozzarella, ham, mushroom
            </span>
          </div>

          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">Pizza Pepperoni</span>
            <span className="text-gray-600 text-sm ml-1">
              Tomato, mozzarella, spicy pepperoni
            </span>
          </div>

          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">
              Pizza Ortolana <span className="text-primary-700 font-bold">(V)</span>
            </span>
            <span className="text-gray-600 text-sm ml-1">
              Seasonal grilled vegetables, mozzarella
            </span>
          </div>

          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">Fresh Seabass-</span>
            <span className="text-gray-600 text-sm ml-1">
              w/ lemon, olive oil and sea salt with salad or fries
            </span>
          </div>

          <div className="leading-relaxed text-gray-700">
            <span className="font-bold text-gray-800 uppercase text-base">
              Pollo con Pomodoro-
            </span>
            <span className="text-gray-600 text-sm ml-1">
              Chicken breast in our tomato & basil sauce, with salad or fries
            </span>
          </div>
        </div>

        {/* Desserts Section */}
        <div className="text-gray-800 text-2xl font-bold mb-6 mt-9 uppercase tracking-wide italic">
          Desserts
        </div>

        <div className="mb-8">
          <div className="text-gray-600 text-sm leading-relaxed">
            Please see the specials board for daily dessert specials.
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 text-sm text-gray-500 leading-relaxed">
          <p className="mb-4">
            <span className="text-primary-700 font-bold">(V)</span> - Vegetarian{' '}
            <span className="text-primary-700 font-bold">(VG)</span> - Vegan
          </p>
          <div className="text-xs text-gray-400 space-y-2">
            <p>Allergies or dietary requirements? Just let us know.</p>
            <p>Gluten-free pasta/pizza, vegan cheese available on request. GF pizza £3 extra.</p>
          </div>
        </div>
      </div>
    </div>
  );
}