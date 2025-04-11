import React from 'react';

const Menu: React.FC = () => {
  return (
    <div>
      <div className="bg-charcoal text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif mb-4">Our Menu</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Discover our authentic Southern Italian and Sicilian dishes, made with the finest ingredients
            and traditional recipes passed down through generations.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="w-full aspect-[3/4] max-w-4xl mx-auto shadow-lg rounded-lg overflow-hidden">
          <iframe 
            src="https://docs.google.com/document/d/e/2PACX-1vSY9iMYrnP07l5Rri5RnVCnMYKQHbmN9T2o6XPym4TIiD1pN_o_tvMydmANEuvi3_KWpLJvXTGZLZF3/pub?embedded=true" 
            className="w-full h-full border-0"
            title="La Dolce Vita Menu"
          />
        </div>

        <div className="text-center mt-8">
          <a
            href="https://docs.google.com/document/d/e/2PACX-1vSY9iMYrnP07l5Rri5RnVCnMYKQHbmN9T2o6XPym4TIiD1pN_o_tvMydmANEuvi3_KWpLJvXTGZLZF3/pub?embedded=true"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center"
          >
            <svg 
              className="w-4 h-4 mr-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            View Full Menu
          </a>
        </div>
      </div>
    </div>
  );
};

export default Menu; 