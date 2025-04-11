import React from 'react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-wall">
      {/* Hero Section */}
      <div className="relative h-[40vh] bg-charcoal">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-serif text-white text-center px-4">
            Our Story
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        {/* Story Section */}
        <section className="mb-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-serif text-charcoal mb-6 text-center">A Taste of Southern Italy</h2>
            <p className="text-lg text-charcoal/80 mb-6">
              La Dolce Vita brings the authentic flavors of Southern Italy and Sicily to the heart of Cardiff. 
              Our journey began with a simple mission: to share the rich culinary heritage of our homeland 
              with the vibrant community of Cardiff.
            </p>
            <p className="text-lg text-charcoal/80">
              Every dish we serve tells a story - from the sun-drenched tomatoes of Sicily to the 
              hand-rolled pasta of Naples. We believe in preserving traditional recipes while adding 
              our own creative touch, ensuring each meal is both authentic and memorable.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-16 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-serif text-charcoal mb-8 text-center">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-mint/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-cactus" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-charcoal mb-2">Authenticity</h3>
              <p className="text-charcoal/80">We stay true to traditional recipes and cooking methods, ensuring an authentic Italian experience.</p>
            </div>
            <div className="text-center">
              <div className="bg-mint/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-cactus" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-charcoal mb-2">Quality</h3>
              <p className="text-charcoal/80">We source the finest ingredients, many imported directly from Italy, to ensure exceptional quality.</p>
            </div>
            <div className="text-center">
              <div className="bg-mint/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-cactus" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-charcoal mb-2">Community</h3>
              <p className="text-charcoal/80">We believe in creating a warm, welcoming atmosphere where everyone feels like family.</p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif text-charcoal mb-8 text-center">Meet Our Team</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-64 bg-charcoal/10"></div>
              <div className="p-6">
                <h3 className="text-xl font-serif text-charcoal mb-2">Chef Marco</h3>
                <p className="text-charcoal/80 mb-4">Head Chef</p>
                <p className="text-charcoal/80">
                  With over 20 years of experience in Italian cuisine, Chef Marco brings his passion 
                  for authentic Southern Italian flavors to every dish he creates.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-64 bg-charcoal/10"></div>
              <div className="p-6">
                <h3 className="text-xl font-serif text-charcoal mb-2">Eleonora</h3>
                <p className="text-charcoal/80 mb-4">Restaurant Manager</p>
                <p className="text-charcoal/80">
                  Eleonora ensures every guest receives the warm, welcoming experience that makes 
                  La Dolce Vita feel like home.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <h2 className="text-3xl font-serif text-charcoal mb-6">Join Us for an Authentic Italian Experience</h2>
          <p className="text-lg text-charcoal/80 mb-8">
            Whether you're joining us for a romantic dinner, family celebration, or casual meal, 
            we look forward to sharing our passion for Italian cuisine with you.
          </p>
          <a href="/contact" className="btn-primary inline-block">
            Make a Reservation
          </a>
        </section>
      </div>
    </div>
  );
};

export default About; 