import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const { hero } = siteContent;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] bg-gradient-to-b from-background to-white pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      {/* Decorative Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #C84B31 0, #C84B31 1px, transparent 0, transparent 50%)`,
          backgroundSize: '10px 10px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-8 md:gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-6 md:space-y-8" data-reveal>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-4 py-2">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-secondary">{hero.badge}</span>
            </div>

            {/* Headline */}
            <h1 className="font-tamil text-5xl md:text-7xl font-bold leading-tight tracking-tight">
              <span className="text-secondary">{hero.headline.line1}</span>
              <br />
              <span className="text-primary">{hero.headline.line2}</span>
            </h1>

            {/* Subtext */}
            <p className="font-tamil text-lg md:text-xl leading-relaxed text-muted max-w-xl">
              {hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="inline-flex items-center justify-center gap-2 bg-accent text-text px-8 py-4 rounded-full text-lg font-semibold hover:bg-accent-hover hover:scale-105 transition-all duration-200 hover:shadow-lg"
              >
                <span className="font-tamil">{hero.ctaPrimary}</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#packages"
                onClick={(e) => handleNavClick(e, '#packages')}
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-secondary text-secondary px-8 py-4 rounded-full text-lg font-semibold hover:bg-secondary hover:text-white transition-all duration-200"
              >
                <span className="font-tamil">{hero.ctaSecondary}</span>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-muted">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="font-tamil">10,000+ மகிழ்ச்சியான பயணிகள்</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="font-tamil">100% பாதுகாப்பு உத்தரவாதம்</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="font-tamil">24/7 ஆதரவு</span>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative" data-reveal>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={hero.image}
                alt={hero.imageAlt}
                className="w-full h-[400px] md:h-[600px] object-cover"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/20 to-transparent" />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-[280px] border-2 border-accent/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="font-tamil text-2xl font-bold text-secondary">15+</p>
                  <p className="font-tamil text-sm text-muted">ஆண்டுகள் அனுபவம்</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
