import React from 'react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-wall">
      {/* Hero Section */}
      <div className="relative h-[30vh]">
        <div className="absolute inset-0 bg-primary-600">
          {/* Decorative Swordfish SVG */}
          <div className="absolute inset-0 overflow-hidden">
            <img 
              src="/images/swordfish.svg" 
              alt="" 
              className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-white/10 w-[700px] opacity-10"
              aria-hidden="true"
            />
          </div>
        </div>
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-5xl md:text-7xl font-serif text-white text-center px-4 font-bold drop-shadow-lg">
            La Nostra Storia
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        {/* Story Section */}
        <section className="mb-20">
          <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-primary-100">
            <h2 className="text-3xl font-serif text-charcoal mb-6 text-center italic">A Taste of Southern Italy</h2>
            <p className="text-lg text-charcoal/80 mb-6 leading-relaxed">
              La Dolce Vita brings the authentic flavors of Southern Italy and Sicily to the heart of Cardiff. 
              Our journey began with a simple mission: to share the rich culinary heritage of our homeland 
              with the vibrant community of Cardiff.
            </p>
            <p className="text-lg text-charcoal/80 leading-relaxed">
              Every dish we serve tells a story - from the sun-drenched tomatoes of Sicily to the 
              hand-rolled pasta of Naples. We believe in preserving traditional recipes while adding 
              our own creative touch, ensuring each meal is both authentic and memorable.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-serif text-charcoal mb-12 text-center italic">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center transform hover:scale-105 transition-transform">
              <div className="bg-mint/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-charcoal mb-3">Authenticity</h3>
              <p className="text-charcoal/80">We stay true to traditional recipes and cooking methods, ensuring an authentic Italian experience.</p>
            </div>
            <div className="text-center transform hover:scale-105 transition-transform">
              <div className="bg-mint/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-charcoal mb-3">Quality</h3>
              <p className="text-charcoal/80">We source the finest ingredients, many imported directly from Italy, to ensure exceptional quality.</p>
            </div>
            <div className="text-center transform hover:scale-105 transition-transform">
              <div className="bg-mint/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-charcoal mb-3">Community</h3>
              <p className="text-charcoal/80">We believe in creating a warm, welcoming atmosphere where everyone feels like family.</p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-serif text-charcoal mb-12 text-center italic">Meet Our Family</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform border border-primary-100">
              <div className="h-72 bg-mint/20"></div>
              <div className="p-8">
                <h3 className="text-2xl font-serif text-charcoal mb-2">Chef Marco</h3>
                <p className="text-accent-500 mb-4 text-lg">Head Chef</p>
                <p className="text-charcoal/80 leading-relaxed">
                  With over 20 years of experience in Italian cuisine, Chef Marco brings his passion 
                  for authentic Southern Italian flavors to every dish he creates.
                </p>
              </div>
            </div>
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform border border-primary-100">
              <div className="h-72 bg-mint/20"></div>
              <div className="p-8">
                <h3 className="text-2xl font-serif text-charcoal mb-2">Eleonora</h3>
                <p className="text-accent-500 mb-4 text-lg">Restaurant Manager</p>
                <p className="text-charcoal/80 leading-relaxed">
                  Eleonora ensures every guest receives the warm, welcoming experience that makes 
                  La Dolce Vita feel like home.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center bg-white/90 backdrop-blur-sm rounded-2xl p-12 shadow-lg border border-primary-100">
          <h2 className="text-3xl font-serif text-charcoal mb-6 italic">Join Our Family Table</h2>
          <p className="text-lg text-charcoal/80 mb-8 leading-relaxed">
            Whether you're joining us for a romantic dinner, family celebration, or casual meal, 
            we look forward to sharing our passion for Italian cuisine with you.
          </p>
          <a href="/contact" className="inline-block bg-accent-400 hover:bg-accent-500 text-white text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all">
            Make a Reservation
          </a>
        </section>
      </div>
    </div>
  );
};

export default About; 