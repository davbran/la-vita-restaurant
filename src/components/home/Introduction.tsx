import React from 'react';

const Introduction: React.FC = () => {
  return (
    <section className="py-20 bg-sand">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center bg-white/80 backdrop-blur-sm rounded-2xl p-6 sm:p-10 shadow-lg">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-brand mb-4 sm:mb-6 text-charcoal">
            Benvenuti a La Dolce Vita
          </h2>
          <p className="text-base sm:text-lg mb-4 sm:mb-6 text-charcoal/80 leading-relaxed">
            Our family story begins with the union of Sicilian passion and Welsh heart. Nestled in the vibrant community of Roath, our family-run business brings a slice of Mediterranean sunshine to Cardiff. With roots deeply planted in both the volcanic soils of Sicily and the rolling hills of Wales, we combine these rich cultural heritages to create something truly unique.
          </p>
          <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed">
            Our father's Sicilian traditions and mother's Welsh warmth infuse everything we do. Each day, we strive to transport you to the sun-drenched shores of Sicily while keeping our feet firmly planted in our beloved Cardiff community. Join us as we share our family's journey and the authentic flavors of the Mediterranean island we're proud to call part of our heritage
          </p>
        </div>
      </div>
    </section>
  );
};

export default Introduction; 