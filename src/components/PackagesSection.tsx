import React from 'react';
import { Clock, MapPin, Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const PackagesSection: React.FC = () => {
  const { packages } = siteContent;

  return (
    <section id="packages" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16" data-reveal>
          <h2 className="font-tamil text-3xl md:text-5xl font-bold text-secondary mb-4">
            {packages.title}
          </h2>
          <p className="font-tamil text-lg md:text-xl text-muted max-w-2xl mx-auto">
            {packages.subtitle}
          </p>
        </div>

        {/* Packages Grid - Bento Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {packages.items.map((pkg, index) => (
            <div
              key={pkg.id}
              data-reveal
              style={{ transitionDelay: `${index * 100}ms` }}
              className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 border-border hover:border-accent/30 ${
                pkg.featured ? 'lg:col-span-2 lg:row-span-1' : ''
              }`}
            >
              {/* Featured Badge */}
              {pkg.featured && (
                <div className="absolute top-4 right-4 z-10 bg-accent text-text px-4 py-1.5 rounded-full text-xs font-semibold shadow-lg">
                  <span className="font-tamil">பிரபலமானது</span>
                </div>
              )}

              {/* Image */}
              <div className="relative h-64 md:h-72 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <h3 className="font-tamil text-xl md:text-2xl font-bold text-secondary mb-2">
                  {pkg.nameTamil}
                </h3>
                <p className="font-tamil text-muted mb-4 leading-relaxed line-clamp-2">
                  {pkg.description}
                </p>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-accent" />
                    <span className="font-tamil">{pkg.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-accent fill-accent" />
                    <span className="font-tamil">4.8/5</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {pkg.highlights.map((highlight, i) => (
                    <span
                      key={i}
                      className="font-tamil text-xs bg-background px-3 py-1 rounded-full text-secondary border border-border"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-2xl md:text-3xl font-bold text-primary">{pkg.price}</p>
                    <p className="font-tamil text-xs text-muted">{pkg.pricePerPerson}</p>
                  </div>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector('#contact');
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="font-tamil bg-accent text-text px-6 py-2.5 rounded-full font-semibold hover:bg-accent-hover transition-colors duration-200 hover:shadow-md"
                  >
                    பதிவு செய்
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12" data-reveal>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 font-tamil text-secondary hover:text-primary font-semibold text-lg group"
          >
            மேலும் பேக்கேஜ்களை பார்க்கவும்
            <MapPin className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};
