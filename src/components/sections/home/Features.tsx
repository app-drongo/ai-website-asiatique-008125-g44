import React from 'react';
import { ChefHat, Clock, Star, Utensils, Heart, Award } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: ChefHat,
      title: 'Authentic Asian Cuisine',
      description:
        'Traditional recipes passed down through generations, prepared by our master chefs with authentic ingredients imported directly from Asia.',
      highlight: 'Master Chefs',
    },
    {
      icon: Clock,
      title: 'Fresh Daily Preparation',
      description:
        'Every dish is prepared fresh daily using the finest ingredients. Our commitment to quality means no shortcuts, just pure culinary excellence.',
      highlight: 'Daily Fresh',
    },
    {
      icon: Star,
      title: 'Award-Winning Experience',
      description:
        'Recognized by culinary experts and food critics worldwide. Our restaurant has earned multiple awards for exceptional Asian cuisine.',
      highlight: 'Award Winner',
    },
    {
      icon: Utensils,
      title: 'Elegant Dining Atmosphere',
      description:
        'Immerse yourself in our sophisticated ambiance that perfectly complements our exquisite cuisine. Every detail crafted for your comfort.',
      highlight: 'Elegant Setting',
    },
    {
      icon: Heart,
      title: 'Passionate Service',
      description:
        'Our dedicated team is passionate about providing exceptional service. We treat every guest like family, ensuring a memorable experience.',
      highlight: 'Passionate Team',
    },
    {
      icon: Award,
      title: 'Premium Quality Promise',
      description:
        'We source only the highest quality ingredients and maintain strict standards in every aspect of our culinary process.',
      highlight: 'Premium Quality',
    },
  ];

  return (
    <section id="features" className="py-24 bg-background relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/20 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-accent/20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full bg-secondary/10 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Star className="w-4 h-4" />
            <span data-editable="sectionBadge">Why Choose Asiatique</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <span data-editable="mainTitle">Exceptional Dining</span>
            <br />
            <span data-editable="mainSubtitle" className="text-primary">
              Experience
            </span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="sectionDescription">
              Discover what makes Asiatique the premier destination for authentic Asian cuisine.
              From our master chefs to our elegant atmosphere, every detail is crafted to
              perfection.
            </span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-card border border-border rounded-2xl p-8 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-2"
              >
                {/* Feature Icon */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>

                  {/* Highlight Badge */}
                  <div className="absolute -top-2 -right-2 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span data-editable={`feature${index + 1}Highlight`}>{feature.highlight}</span>
                  </div>
                </div>

                {/* Feature Content */}
                <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                  <span data-editable={`feature${index + 1}Title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`feature${index + 1}Description`}>
                    {feature.description}
                  </span>
                </p>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-3xl p-12 border border-border">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              <span data-editable="ctaTitle">Ready to Experience Excellence?</span>
            </h3>

            <p className="text-muted-foreground mb-8 text-lg">
              <span data-editable="ctaDescription">
                Join us for an unforgettable culinary journey through the finest Asian flavors.
                Reserve your table today and discover why Asiatique is the talk of the town.
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors duration-300 shadow-lg hover:shadow-xl">
                <span data-editable="primaryCtaText">Make Reservation</span>
              </button>

              <button className="px-8 py-4 bg-transparent border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                <span data-editable="secondaryCtaText">View Menu</span>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-8 mt-8 pt-8 border-t border-border">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Star className="w-5 h-5 text-primary fill-current" />
                <span className="font-semibold">
                  <span data-editable="rating">4.9</span>
                </span>
                <span data-editable="ratingText">Rating</span>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <Award className="w-5 h-5 text-primary" />
                <span data-editable="awardsText">Award Winning</span>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <Heart className="w-5 h-5 text-primary fill-current" />
                <span data-editable="customersText">1000+ Happy Customers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
