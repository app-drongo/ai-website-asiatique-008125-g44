'use client';

import React, { useState, useEffect } from 'react';
import { ChefHat, Star, ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const config = {
    restaurantName: 'Asiatique',
    tagline: 'Authentic Asian Cuisine',
    description:
      'Experience the finest flavors of Asia in an elegant atmosphere. Our master chefs craft each dish with traditional techniques and the freshest ingredients.',
    ctaText: 'Reserve Your Table',
    ctaHref: '#reservations',
    secondaryCtaText: 'View Menu',
    secondaryCtaHref: '#menu',
    videoText: 'Watch Our Story',
    rating: '4.9',
    reviewCount: '2,847',
    specialOffer: 'Grand Opening - 20% Off',
    heroImages: [
      '/api/placeholder/800/600',
      '/api/placeholder/800/600',
      '/api/placeholder/800/600',
    ],
  };

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % config.heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [config.heroImages.length]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {config.heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-30' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`${config.restaurantName} ambiance ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/90" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-bounce">
        <ChefHat className="w-8 h-8 text-primary opacity-60" />
      </div>
      <div className="absolute bottom-32 right-16 animate-pulse">
        <Star className="w-6 h-6 text-accent opacity-40" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Special Offer Badge */}
        <div
          className={`inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <Star className="w-4 h-4 text-primary mr-2" />
          <span className="text-sm font-medium text-primary" data-editable="specialOffer">
            {config.specialOffer}
          </span>
        </div>

        {/* Main Heading */}
        <h1
          className={`text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 transition-all duration-1000 delay-200 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <span
            data-editable="restaurantName"
            className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
          >
            {config.restaurantName}
          </span>
        </h1>

        {/* Tagline */}
        <p
          className={`text-xl sm:text-2xl text-muted-foreground mb-8 transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <span data-editable="tagline">{config.tagline}</span>
        </p>

        {/* Description */}
        <p
          className={`text-lg text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed transition-all duration-1000 delay-400 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <span data-editable="description">{config.description}</span>
        </p>

        {/* Rating */}
        <div
          className={`flex items-center justify-center gap-4 mb-12 transition-all duration-1000 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-primary text-primary" />
            ))}
          </div>
          <span className="text-foreground font-semibold" data-editable="rating">
            {config.rating}
          </span>
          <span className="text-muted-foreground">
            (<span data-editable="reviewCount">{config.reviewCount}</span> reviews)
          </span>
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 transition-all duration-1000 delay-600 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <button
            onClick={() => scrollToSection(config.ctaHref)}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="group inline-flex items-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => scrollToSection(config.secondaryCtaHref)}
            data-editable-href="secondaryCtaHref"
            data-href={config.secondaryCtaHref}
            className="group inline-flex items-center px-8 py-4 bg-secondary text-secondary-foreground rounded-lg font-semibold text-lg hover:bg-secondary/80 transition-all duration-300 hover:scale-105"
          >
            <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
          </button>

          <button className="group inline-flex items-center px-6 py-4 text-foreground hover:text-primary transition-colors duration-300">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-3 group-hover:bg-primary/20 transition-colors">
              <Play className="w-5 h-5 text-primary ml-1" />
            </div>
            <span data-editable="videoText" className="font-medium">
              {config.videoText}
            </span>
          </button>
        </div>

        {/* Scroll Indicator */}
        <div
          className={`animate-bounce transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
            <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background/50 to-transparent pointer-events-none" />

      {/* Image Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {config.heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentImageIndex ? 'bg-primary w-8' : 'bg-muted-foreground/50'
            }`}
            aria-label={`View image ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
