import React from 'react';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
  dish: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Food Blogger',
    content:
      'Asiatique delivers an extraordinary culinary journey. Every dish is a masterpiece of authentic Asian flavors with a modern twist. The attention to detail is remarkable.',
    rating: 5,
    image: '/api/placeholder/80/80',
    dish: 'Signature Pad Thai',
  },
  {
    id: 2,
    name: 'Marcus Rodriguez',
    role: 'Local Food Critic',
    content:
      "The ambiance and flavors at Asiatique are unmatched. From the moment you walk in, you're transported to a world of culinary excellence. Highly recommended!",
    rating: 5,
    image: '/api/placeholder/80/80',
    dish: 'Dragon Roll Sushi',
  },
  {
    id: 3,
    name: 'Emily Watson',
    role: 'Regular Customer',
    content:
      "I've been coming here for years, and the quality never disappoints. The staff is incredibly welcoming, and every meal feels like a special occasion.",
    rating: 5,
    image: '/api/placeholder/80/80',
    dish: 'Miso Ramen',
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Business Executive',
    content:
      'Perfect for both business dinners and romantic evenings. The service is impeccable, and the fusion of traditional and contemporary Asian cuisine is brilliant.',
    rating: 5,
    image: '/api/placeholder/80/80',
    dish: 'Peking Duck',
  },
  {
    id: 5,
    name: 'Lisa Thompson',
    role: 'Food Enthusiast',
    content:
      'Asiatique has redefined my understanding of Asian cuisine. Each visit brings new discoveries, and the presentation is as stunning as the taste.',
    rating: 5,
    image: '/api/placeholder/80/80',
    dish: 'Wagyu Beef Teriyaki',
  },
  {
    id: 6,
    name: 'James Park',
    role: 'Chef & Restaurateur',
    content:
      "As a fellow chef, I'm impressed by the innovation and respect for tradition at Asiatique. The balance of flavors and textures is absolutely phenomenal.",
    rating: 5,
    image: '/api/placeholder/80/80',
    dish: 'Lobster Tom Yum',
  },
];

export default function Testimonials() {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-24 bg-background relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Quote className="w-4 h-4" />
            <span data-editable="badge">Customer Stories</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">What Our Guests Say</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Discover why food lovers from around the world choose Asiatique for their most
              memorable dining experiences
            </span>
          </p>
        </div>

        {/* Statistics Bar */}
        <div className="flex flex-wrap justify-center items-center gap-8 mb-16 p-6 bg-card rounded-2xl border border-border">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">
              <span data-editable="stat1Number">2,500+</span>
            </div>
            <div className="text-sm text-muted-foreground">
              <span data-editable="stat1Label">Happy Customers</span>
            </div>
          </div>

          <div className="hidden md:block w-px h-12 bg-border"></div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">{renderStars(5)}</div>
            <div className="text-sm text-muted-foreground">
              <span data-editable="stat2Label">Average Rating</span>
            </div>
          </div>

          <div className="hidden md:block w-px h-12 bg-border"></div>

          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">
              <span data-editable="stat3Number">98%</span>
            </div>
            <div className="text-sm text-muted-foreground">
              <span data-editable="stat3Label">Satisfaction Rate</span>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group bg-card border border-border rounded-2xl p-6 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <Quote className="w-8 h-8 text-primary" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">{renderStars(testimonial.rating)}</div>

              {/* Content */}
              <blockquote className="text-foreground mb-6 leading-relaxed">
                <span data-editable={`testimonial${testimonial.id}Content`}>
                  "{testimonial.content}"
                </span>
              </blockquote>

              {/* Favorite Dish */}
              <div className="text-sm text-primary font-medium mb-4 bg-primary/10 px-3 py-1 rounded-full inline-block">
                <span data-editable={`testimonial${testimonial.id}Dish`}>
                  Favorite: {testimonial.dish}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent overflow-hidden">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    <span data-editable={`testimonial${testimonial.id}Name`}>
                      {testimonial.name}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable={`testimonial${testimonial.id}Role`}>
                      {testimonial.role}
                    </span>
                  </div>
                </div>
              </div>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            <span data-editable="ctaTitle">Ready to Create Your Own Story?</span>
          </h3>

          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            <span data-editable="ctaDescription">
              Join thousands of satisfied guests who have made Asiatique their favorite dining
              destination. Book your table today and experience the magic yourself.
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors duration-300 shadow-lg hover:shadow-xl">
              <span data-editable="ctaButton1">Book Your Table</span>
            </button>

            <button className="bg-card text-foreground border border-border px-8 py-3 rounded-full font-semibold hover:bg-accent hover:text-accent-foreground transition-all duration-300">
              <span data-editable="ctaButton2">View Menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-4 w-2 h-2 bg-primary rounded-full animate-pulse"></div>
      <div
        className="absolute top-3/4 right-8 w-3 h-3 bg-accent rounded-full animate-pulse"
        style={{ animationDelay: '1s' }}
      ></div>
      <div
        className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-secondary rounded-full animate-pulse"
        style={{ animationDelay: '2s' }}
      ></div>
    </section>
  );
}
