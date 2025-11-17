import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  const config = {
    restaurantName: 'Asiatique',
    tagline: 'Authentic Asian Cuisine',
    description:
      'Experience the finest flavors of Asia in an elegant atmosphere. From traditional recipes to modern interpretations, we bring you a culinary journey through the diverse tastes of Asian cuisine.',
    address: '123 Culinary Street, Gourmet District, City 12345',
    phone: '+1 (555) 123-4567',
    email: 'info@asiatique.com',
    hours: 'Mon-Sun: 11:00 AM - 10:00 PM',
    companyLinks: [
      { label: 'About Asiatique', href: '#about' },
      { label: 'Menu', href: '#features' },
      { label: 'Reservations', href: '#contact' },
    ],
    legalLinks: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
    socialLinks: [
      { platform: 'Facebook', href: '#' },
      { platform: 'Instagram', href: '#' },
      { platform: 'Twitter', href: '#' },
    ],
    copyright: '© 2024 Asiatique Restaurant. All rights reserved.',
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Restaurant Info */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                <span data-editable="restaurantName">{config.restaurantName}</span>
              </h3>
              <p className="text-primary font-medium mb-3">
                <span data-editable="tagline">{config.tagline}</span>
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground" data-editable="address">
                  {config.address}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a
                  href={`tel:${config.phone}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-editable-href="phone"
                  data-href={`tel:${config.phone}`}
                >
                  <span data-editable="phone">{config.phone}</span>
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a
                  href={`mailto:${config.email}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-editable-href="email"
                  data-href={`mailto:${config.email}`}
                >
                  <span data-editable="email">{config.email}</span>
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground" data-editable="hours">
                  {config.hours}
                </span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">
              <span data-editable="companyTitle">Company</span>
            </h4>
            <ul className="space-y-3">
              {config.companyLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-editable-href={`companyLink${index}Href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLink${index}Label`}>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">
              <span data-editable="legalTitle">Legal</span>
            </h4>
            <ul className="space-y-3">
              {config.legalLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-editable-href={`legalLink${index}Href`}
                    data-href={link.href}
                  >
                    <span data-editable={`legalLink${index}Label`}>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <div className="mt-6">
              <h5 className="font-medium text-foreground mb-3 text-sm">
                <span data-editable="socialTitle">Follow Us</span>
              </h5>
              <div className="flex gap-3">
                {config.socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-8 h-8 bg-muted hover:bg-primary rounded-full flex items-center justify-center transition-colors group"
                    data-editable-href={`socialLink${index}Href`}
                    data-href={social.href}
                    aria-label={social.platform}
                  >
                    <span className="text-xs font-medium text-muted-foreground group-hover:text-primary-foreground transition-colors">
                      {social.platform.charAt(0)}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
              <span data-editable="copyright">{config.copyright}</span>
            </p>
            <div className="flex items-center gap-6">
              <span className="text-xs text-muted-foreground">
                <span data-editable="madeWith">Made with</span>
                <span className="text-primary mx-1">♥</span>
                <span data-editable="madeBy">for food lovers</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
