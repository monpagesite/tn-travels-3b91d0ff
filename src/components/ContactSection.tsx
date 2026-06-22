import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
  const { contact, brand } = siteContent;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData);
    alert('உங்கள் செய்தி அனுப்பப்பட்டது! நாங்கள் விரைவில் தொடர்பு கொள்வோம்.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16" data-reveal>
          <h2 className="font-tamil text-3xl md:text-5xl font-bold text-secondary mb-4">
            {contact.title}
          </h2>
          <p className="font-tamil text-lg md:text-xl text-muted max-w-2xl mx-auto">
            {contact.subtitle}
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {/* Left - Form */}
          <div data-reveal>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="font-tamil block text-sm font-medium text-secondary mb-2"
                >
                  {contact.form.name}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={contact.form.placeholder.name}
                  required
                  className="font-tamil w-full px-4 py-3 rounded-xl border-2 border-border focus:border-accent focus:outline-none transition-colors duration-200"
                />
              </div>

              {/* Email & Phone */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="font-tamil block text-sm font-medium text-secondary mb-2"
                  >
                    {contact.form.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={contact.form.placeholder.email}
                    required
                    className="font-tamil w-full px-4 py-3 rounded-xl border-2 border-border focus:border-accent focus:outline-none transition-colors duration-200"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="font-tamil block text-sm font-medium text-secondary mb-2"
                  >
                    {contact.form.phone}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={contact.form.placeholder.phone}
                    required
                    className="font-tamil w-full px-4 py-3 rounded-xl border-2 border-border focus:border-accent focus:outline-none transition-colors duration-200"
                  />
                </div>
              </div>

              {/* Destination */}
              <div>
                <label
                  htmlFor="destination"
                  className="font-tamil block text-sm font-medium text-secondary mb-2"
                >
                  {contact.form.destination}
                </label>
                <input
                  type="text"
                  id="destination"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder={contact.form.placeholder.destination}
                  className="font-tamil w-full px-4 py-3 rounded-xl border-2 border-border focus:border-accent focus:outline-none transition-colors duration-200"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="font-tamil block text-sm font-medium text-secondary mb-2"
                >
                  {contact.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={contact.form.placeholder.message}
                  rows={5}
                  required
                  className="font-tamil w-full px-4 py-3 rounded-xl border-2 border-border focus:border-accent focus:outline-none transition-colors duration-200 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full font-tamil bg-accent text-text px-8 py-4 rounded-full font-semibold hover:bg-accent-hover hover:scale-[1.02] transition-all duration-200 hover:shadow-lg flex items-center justify-center gap-2"
              >
                {contact.form.submit}
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

          {/* Right - Contact Info & Map */}
          <div className="space-y-6" data-reveal>
            {/* Contact Info Card */}
            <div className="bg-background rounded-2xl p-8 border-2 border-border">
              <h3 className="font-tamil text-2xl font-bold text-secondary mb-6">
                {contact.info.title}
              </h3>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-tamil text-sm text-muted mb-1">
                      {contact.info.phone.label}
                    </p>
                    <a
                      href={`tel:${brand.phone}`}
                      className="text-lg font-semibold text-secondary hover:text-primary transition-colors"
                    >
                      {contact.info.phone.value}
                    </a>
                    <p className="font-tamil text-xs text-muted mt-1">
                      {contact.info.phone.note}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-tamil text-sm text-muted mb-1">
                      {contact.info.email.label}
                    </p>
                    <a
                      href={`mailto:${brand.email}`}
                      className="text-lg font-semibold text-secondary hover:text-primary transition-colors"
                    >
                      {contact.info.email.value}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-tamil text-sm text-muted mb-1">
                      {contact.info.address.label}
                    </p>
                    <p className="text-secondary">{contact.info.address.value}</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-tamil text-sm text-muted mb-1">
                      {contact.info.hours.label}
                    </p>
                    <p className="text-secondary whitespace-pre-line">
                      {contact.info.hours.value}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-background rounded-2xl overflow-hidden border-2 border-border h-64">
              <div className="w-full h-full bg-gradient-to-br from-secondary/5 to-primary/5 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-accent mx-auto mb-3" />
                  <p className="font-tamil text-muted">Chennai, Tamil Nadu</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
