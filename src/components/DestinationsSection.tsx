import React from 'react';
import { MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const DestinationsSection: React.FC = () => {
  const { destinations } = siteContent;

  return (
    <section id="destinations" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16" data-reveal>
          <h2 className="font-tamil text-3xl md:text-5xl font-bold text-secondary mb-4">
            {destinations.title}
          </h2>
          <p className="font-tamil text-lg md:text-xl text-muted max-w-2xl mx-auto">
            {destinations.subtitle}
          </p>
        </div>

        {/* Horizontal Scroll Gallery */}
        <div className="relative" data-reveal>
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {destinations.items.map((destination, index) => (
              <div
                key={index}
                className="flex-none w-[280px] md:w-[320px] group snap-start"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 border-border hover:border-accent/30">
                  {/* Image */}
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent" />

                    {/* Content Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="w-5 h-5 text-accent" />
                        <span className="font-tamil text-sm text-accent font-semibold">
                          {destination.tours}
                        </span>
                      </div>
                      <h3 className="font-tamil text-2xl font-bold mb-1">
                        {destination.name}
                      </h3>
                      <p className="font-tamil text-sm text-white/90">
                        {destination.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Hint */}
          <div className="text-center mt-6">
            <p className="font-tamil text-sm text-muted">← இடது-வலது நகர்த்தி பார்க்கவும் →</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12" data-reveal>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 font-tamil bg-accent text-text px-8 py-4 rounded-full font-semibold hover:bg-accent-hover hover:scale-105 transition-all duration-200 hover:shadow-lg"
          >
            உங்கள் பயணத்தை திட்டமிடுங்கள்
          </a>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};
