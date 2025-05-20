import React from 'react';

const Menu: React.FC = () => {
  return (
    <div className="min-h-screen bg-wall">
      {/* Hero Section */}
      <div className="relative h-[30vh]">
        <div className="absolute inset-0 bg-primary-600 z-0">
          {/* Decorative Swordfish SVG */}
          <div className="absolute inset-0">
            <img 
              src="/images/swordfish.svg" 
              alt="" 
              className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-white/10 w-3/4 opacity-10"
              aria-hidden="true"
            />
          </div>
        </div>
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-5xl md:text-7xl font-brand text-white text-center px-4 font-bold drop-shadow-lg">
            Our Menu
          </h1>
        </div>
      </div>

      {/* Menu Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Menu Introduction */}
          <div className="text-center mb-12">
            <p className="text-lg text-charcoal/80">
              Our menu celebrates the rich flavors of Southern Italy, featuring traditional recipes 
              passed down through generations. Each dish is prepared with authentic ingredients 
              and served with love.
            </p>
          </div>

          {/* Embedded Menu */}
          <div className="backdrop-blur-sm rounded-2xl p-2">
            <iframe
              src="/Menu Spring 2025 Website.pdf#toolbar=0&navpanes=0"
              className="w-full h-[800px] rounded-xl"
              title="La Vita Menu"
            >
             
            </iframe>
          </div> 
          <div className="text-center mt-8 sm:mt-12">
          <button
                onClick={() => {
                  window.open('/Menu Spring 2025 Website.pdf', '_blank');
                }}
                className="btn-primary rounded-full px-6 sm:px-8 py-2 sm:py-3 text-base sm:text-lg inline-block font-brand"
              >
                Download PDF
              </button>
            </div>
          </div>
        </div>

    </div>
  );
};

export default Menu; 