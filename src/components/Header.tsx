import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo & Brand */}
            <div className="flex items-center">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg md:text-xl">TN</span>
              </div>
              <div className="ml-3">
                <h1 className="font-display text-xl md:text-2xl text-secondary font-bold">
                  {siteContent.brand.name}
                </h1>
                <p className="text-xs text-muted hidden sm:block">{siteContent.brand.tagline}</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {siteContent.navigation.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-secondary hover:text-primary transition-colors duration-200 font-medium"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              {/* Phone */}
              <div className="hidden sm:flex items-center gap-2">
                <Phone className="w-5 h-5 text-accent" />
                <span className="text-sm md:text-base text-secondary font-medium">
                  {siteContent.brand.phone}
                </span>
              </div>

              {/* CTA Button */}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="hidden sm:block bg-accent text-text px-6 py-2.5 rounded-full font-medium hover:bg-accent-hover hover:scale-105 transition-all duration-200 hover:shadow-md"
              >
                {siteContent.hero.ctaPrimary}
              </a>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 text-secondary hover:text-primary transition-colors"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-secondary" />
          <div className="relative h-full flex flex-col items-center justify-center p-8">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-white hover:text-accent transition-colors"
              aria-label="Close menu"
            >
              <X className="w-8 h-8" />
            </button>

            <nav className="flex flex-col items-center gap-8">
              {siteContent.navigation.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-white text-3xl font-display font-semibold hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-12 flex flex-col items-center gap-4">
              <div className="flex items-center gap-2 text-white">
                <Phone className="w-5 h-5 text-accent" />
                <span className="text-lg font-medium">{siteContent.brand.phone}</span>
              </div>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="bg-accent text-text px-8 py-3 rounded-full font-semibold hover:bg-accent-hover transition-colors"
              >
                {siteContent.hero.ctaPrimary}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
