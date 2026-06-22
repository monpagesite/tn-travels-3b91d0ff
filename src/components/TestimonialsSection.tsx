import React from 'react';
import { Star, Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = siteContent;

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16" data-reveal>
          <h2 className="font-tamil text-3xl md:text-5xl font-bold text-secondary mb-4">
            {testimonials.title}
          </h2>
          <p className="font-tamil text-lg md:text-xl text-muted max-w-2xl mx-auto">
            {testimonials.subtitle}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.items.map((testimonial, index) => (
            <div
              key={index}
              data-reveal
              style={{ transitionDelay: `${index * 100}ms` }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border-2 border-border hover:border-accent/30"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-10 h-10 text-accent/30" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                ))}
              </div>

              {/* Text */}
              <p className="font-tamil text-muted leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-border">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-accent/20"
                />
                <div>
                  <p className="font-tamil font-semibold text-secondary">{testimonial.name}</p>
                  <p className="font-tamil text-sm text-muted">{testimonial.location}</p>
                </div>
              </div>

              {/* Tour Badge */}
              <div className="mt-4">
                <span className="font-tamil text-xs bg-accent/10 text-accent px-3 py-1.5 rounded-full border border-accent/20">
                  {testimonial.tour}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof Banner */}
        <div
          className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
          data-reveal
        >
          {[
            { number: '10,000+', label: 'மகிழ்ச்சியான பயணிகள்' },
            { number: '500+', label: 'வெற்றிகரமான சுற்றுலாக்கள்' },
            { number: '4.9/5', label: 'சராசரி மதிப்பீடு' },
            { number: '15+', label: 'ஆண்டுகள் அனுபவம்' },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-2xl shadow-md border-2 border-border"
            >
              <p className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.number}</p>
              <p className="font-tamil text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
