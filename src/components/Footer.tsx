import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const socialIcons = {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
};

export const Footer: React.FC = () => {
  const { footer, brand } = siteContent;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">TN</span>
              </div>
              <div className="ml-3">
                <h3 className="font-display text-2xl font-bold">{brand.name}</h3>
                <p className="font-tamil text-sm text-white/70">{brand.tagline}</p>
              </div>
            </div>
            <p className="font-tamil text-white/80 leading-relaxed mb-6 max-w-md">
              {footer.about.text}
            </p>

            {/* Contact Quick Links */}
            <div className="space-y-2">
              <a
                href={`tel:${brand.phone}`}
                className="flex items-center gap-2 text-white/80 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{brand.phone}</span>
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="flex items-center gap-2 text-white/80 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{brand.email}</span>
              </a>
              <div className="flex items-start gap-2 text-white/80">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="text-sm">{brand.address}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-tamil text-lg font-semibold mb-4">{footer.quickLinks.title}</h4>
            <ul className="space-y-3">
              {footer.quickLinks.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="font-tamil text-white/80 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-tamil text-lg font-semibold mb-4">{footer.social.title}</h4>
            <div className="flex flex-wrap gap-3">
              {footer.social.links.map((social) => {
                const IconComponent = socialIcons[social.icon as keyof typeof socialIcons];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    aria-label={social.platform}
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-200"
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>

            {/* Newsletter Signup (Optional) */}
            <div className="mt-6">
              <p className="font-tamil text-sm text-white/70 mb-3">
                சிறப்பு சலுகைகளை பெறுங்கள்
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="உங்கள் மின்னஞ்சல்"
                  className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-accent text-sm"
                />
                <button className="bg-accent text-text px-4 py-2 rounded-lg hover:bg-accent-hover transition-colors">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-tamil text-white/60 text-sm text-center md:text-left">
              {footer.copyright}
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a
                href="#privacy"
                className="font-tamil text-white/60 hover:text-accent transition-colors"
              >
                தனியுரிமை கொள்கை
              </a>
              <a
                href="#terms"
                className="font-tamil text-white/60 hover:text-accent transition-colors"
              >
                விதிமுறைகள்
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
