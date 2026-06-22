import React from 'react';
import { Shield, Wallet, Users, Heart, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Shield,
  Wallet,
  Users,
  Heart,
};

export const WhyUsSection: React.FC = () => {
  const { whyUs } = siteContent;

  return (
    <section id="why-us" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16" data-reveal>
          <h2 className="font-tamil text-3xl md:text-5xl font-bold text-secondary mb-4">
            {whyUs.title}
          </h2>
          <p className="font-tamil text-lg md:text-xl text-muted max-w-3xl mx-auto">
            {whyUs.subtitle}
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {whyUs.pillars.map((pillar, index) => {
            const IconComponent = iconMap[pillar.icon];
            return (
              <div
                key={index}
                data-reveal
                style={{ transitionDelay: `${index * 100}ms` }}
                className="group bg-white rounded-2xl p-8 md:p-10 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 border-border hover:border-accent/30"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-8 h-8 text-accent" />
                </div>

                {/* Title */}
                <h3 className="font-tamil text-2xl md:text-3xl font-bold text-secondary mb-2">
                  {pillar.title}
                </h3>

                {/* Stat */}
                <p className="font-tamil text-accent font-semibold text-lg mb-4">{pillar.stat}</p>

                {/* Description */}
                <p className="font-tamil text-muted leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>

        {/* Trust Banner */}
        <div
          className="mt-12 md:mt-16 bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 md:p-12 text-center text-white shadow-xl"
          data-reveal
        >
          <div className="max-w-3xl mx-auto">
            <h3 className="font-tamil text-2xl md:text-4xl font-bold mb-4">
              10,000+ குடும்பங்கள் ஏற்கனவே நம்பியுள்ளனர்
            </h3>
            <p className="font-tamil text-lg md:text-xl mb-6 opacity-95">
              உங்கள் பயணத்தை மறக்க முடியாததாக மாற்ற நாங்கள் தயாராக இருக்கிறோம்
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                const element = document.querySelector('#contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-block font-tamil bg-white text-primary px-8 py-4 rounded-full font-bold hover:bg-background transition-colors duration-200 hover:shadow-lg"
            >
              இன்றே ஆரம்பிக்கவும்
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
