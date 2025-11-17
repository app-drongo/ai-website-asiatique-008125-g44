import React from 'react';
import { Clock, Users, Award, Heart } from 'lucide-react';

export default function About() {
  const config = {
    badge: 'Our Story',
    title: 'Authentic Asian Cuisine with a Modern Touch',
    subtitle: 'Where Tradition Meets Innovation',
    description:
      'Founded in 2010, Asiatique has been serving authentic Asian cuisine with a contemporary twist. Our passion for culinary excellence and commitment to using the finest ingredients has made us a beloved destination for food enthusiasts.',
    longDescription:
      'Our journey began with a simple vision: to bring the authentic flavors of Asia to your table while embracing modern culinary techniques. Every dish tells a story of tradition, crafted with love and served with pride.',
    stats: [
      { number: '13+', label: 'Years of Excellence', icon: Clock },
      { number: '50K+', label: 'Happy Customers', icon: Users },
      { number: '25+', label: 'Awards Won', icon: Award },
      { number: '100%', label: 'Made with Love', icon: Heart },
    ],
    values: [
      {
        title: 'Authentic Flavors',
        description:
          'We source traditional spices and ingredients directly from Asia to ensure authentic taste in every dish.',
      },
      {
        title: 'Fresh Ingredients',
        description:
          'Only the freshest, highest quality ingredients make it to your plate. We believe freshness makes all the difference.',
      },
      {
        title: 'Culinary Expertise',
        description:
          'Our master chefs bring decades of experience and passion for Asian cuisine to create unforgettable dining experiences.',
      },
    ],
    chefName: 'Master Chef Lin Wei',
    chefTitle: 'Executive Chef & Founder',
    chefDescription:
      'With over 20 years of culinary experience across Asia, Chef Lin Wei brings authentic techniques and innovative presentations to every dish at Asiatique.',
  };

  return (
    <section id="about" className="relative py-24 bg-background overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border border-primary rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-primary/10 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-accent rotate-45"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full mb-6">
            <span className="text-primary font-medium" data-editable="badge">
              {config.badge}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-primary font-medium mb-4">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {config.stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <IconComponent className="w-8 h-8 text-primary" />
                </div>
                <div
                  className="text-3xl md:text-4xl font-bold text-foreground mb-2"
                  data-editable={`stat${index}Number`}
                >
                  {stat.number}
                </div>
                <div
                  className="text-muted-foreground font-medium"
                  data-editable={`stat${index}Label`}
                >
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed text-lg">
                <span data-editable="longDescription">{config.longDescription}</span>
              </p>
            </div>

            {/* Values */}
            <div className="space-y-6">
              {config.values.map((value, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-3 group-hover:scale-150 transition-transform duration-300"></div>
                  <div>
                    <h4 className="text-xl font-semibold text-foreground mb-2">
                      <span data-editable={`value${index}Title`}>{value.title}</span>
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`value${index}Description`}>{value.description}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Chef Section */}
          <div className="relative">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              {/* Chef Image Placeholder */}
              <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-12 h-12 text-primary" />
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  <span data-editable="chefName">{config.chefName}</span>
                </h3>
                <p className="text-primary font-medium mb-4">
                  <span data-editable="chefTitle">{config.chefTitle}</span>
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable="chefDescription">{config.chefDescription}</span>
                </p>
              </div>

              {/* Decorative Quote */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="text-center">
                  <div className="text-4xl text-primary/20 mb-2">"</div>
                  <p className="text-foreground font-medium italic">
                    <span data-editable="chefQuote">
                      Cooking is not just about feeding the body, but nourishing the soul with every
                      bite.
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/20 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent/30 rounded-full animate-pulse delay-1000"></div>
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-2xl p-12">
          <h3 className="text-3xl font-bold text-foreground mb-4">
            <span data-editable="ctaTitle">Experience Our Culinary Journey</span>
          </h3>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            <span data-editable="ctaDescription">
              Join us for an unforgettable dining experience where every dish tells a story of
              tradition, passion, and culinary excellence.
            </span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-300 shadow-lg hover:shadow-xl">
              <span data-editable="ctaButton1">Make a Reservation</span>
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              <span data-editable="ctaButton2">View Our Menu</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
