'use client';

import React, { useState } from 'react';
import { ArrowRight, Star, Clock, Users, ChefHat, Sparkles } from 'lucide-react';

export default function Cta() {
  const [isHovered, setIsHovered] = useState(false);

  const config = {
    badge: 'Limited Time Offer',
    title: 'Experience Authentic Asian Cuisine',
    subtitle: 'Reserve Your Table Today',
    description:
      'Join us for an unforgettable culinary journey through the flavors of Asia. Our master chefs craft each dish with traditional techniques and the finest ingredients.',
    primaryCta: 'Book Your Table',
    primaryCtaHref: '/reservations',
    secondaryCta: 'View Menu',
    secondaryCtaHref: '/menu',
    offer: '20% OFF',
    offerText: 'First Visit',
    stats: [
      { icon: Star, value: '4.9', label: 'Rating' },
      { icon: Users, value: '10K+', label: 'Happy Guests' },
      { icon: ChefHat, value: '25+', label: 'Signature Dishes' },
    ],
    urgency: 'Only 12 tables available tonight',
    features: [
      'Authentic Asian flavors',
      'Fresh ingredients daily',
      'Expert chef preparation',
      'Elegant dining atmosphere',
    ],
  };

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-accent/5 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-secondary/10 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Sparkles className="absolute top-20 right-1/4 w-6 h-6 text-primary/30 animate-bounce delay-300" />
        <Sparkles className="absolute bottom-32 left-1/3 w-4 h-4 text-accent/40 animate-bounce delay-700" />
        <Sparkles className="absolute top-1/3 right-1/3 w-5 h-5 text-secondary/30 animate-bounce delay-1000" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary mb-6 animate-fade-in">
          <Clock className="w-4 h-4" />
          <span data-editable="badge">{config.badge}</span>
        </div>

        {/* Main Content */}
        <div className="space-y-6 mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight animate-fade-in-up delay-200">
            <span data-editable="title">{config.title}</span>
          </h1>

          <h2 className="text-xl sm:text-2xl text-primary font-semibold animate-fade-in-up delay-300">
            <span data-editable="subtitle">{config.subtitle}</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-400">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Offer Badge */}
        <div className="relative inline-block mb-8 animate-fade-in-up delay-500">
          <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-8 py-4 rounded-2xl shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-300">
            <div className="text-3xl font-bold">
              <span data-editable="offer">{config.offer}</span>
            </div>
            <div className="text-sm opacity-90">
              <span data-editable="offerText">{config.offerText}</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-10 animate-fade-in-up delay-600">
          {config.stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-2 group-hover:bg-primary/20 transition-colors duration-300">
                  <IconComponent className="w-6 h-6 text-primary" />
                </div>
                <div
                  className="text-2xl font-bold text-foreground"
                  data-editable={`stat${index}Value`}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground" data-editable={`stat${index}Label`}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 animate-fade-in-up delay-700">
          <button
            onClick={() => (window.location.href = config.primaryCtaHref)}
            data-editable-href="primaryCtaHref"
            data-href={config.primaryCtaHref}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg min-w-[200px]"
          >
            <span data-editable="primaryCta">{config.primaryCta}</span>
            <ArrowRight
              className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
          </button>

          <button
            onClick={() => (window.location.href = config.secondaryCtaHref)}
            data-editable-href="secondaryCtaHref"
            data-href={config.secondaryCtaHref}
            className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 border border-border min-w-[200px]"
          >
            <span data-editable="secondaryCta">{config.secondaryCta}</span>
          </button>
        </div>

        {/* Urgency Message */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-destructive/10 border border-destructive/20 rounded-full text-sm text-destructive animate-fade-in-up delay-800">
          <div className="w-2 h-2 bg-destructive rounded-full animate-pulse"></div>
          <span data-editable="urgency">{config.urgency}</span>
        </div>

        {/* Features List */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-in-up delay-900">
          {config.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span data-editable={`feature${index}`}>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }
        .delay-400 {
          animation-delay: 0.4s;
        }
        .delay-500 {
          animation-delay: 0.5s;
        }
        .delay-600 {
          animation-delay: 0.6s;
        }
        .delay-700 {
          animation-delay: 0.7s;
        }
        .delay-800 {
          animation-delay: 0.8s;
        }
        .delay-900 {
          animation-delay: 0.9s;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
}
