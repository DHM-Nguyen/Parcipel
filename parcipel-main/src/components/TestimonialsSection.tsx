import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah M.",
    age: "22, Studentin",
    text: "Parcipel hat mein Leben verändert! Endlich schaffe ich es, meine Lernziele konsequent zu verfolgen. Die App macht Disziplin zu einem Spiel.",
    rating: 5,
    avatar: "👩‍🎓"
  },
  {
    name: "Max K.",
    age: "19, Azubi",
    text: "So macht Selbstdisziplin endlich Spaß! Die Challenges sind perfekt für meinen Alltag und die Belohnungen motivieren mich täglich.",
    rating: 5,
    avatar: "👨‍💼"
  },
  {
    name: "Lisa T.",
    age: "25, Young Professional",
    text: "Ich bin begeistert von der wissenschaftlichen Herangehensweise. Parcipel hilft mir dabei, meine Ziele zu erreichen - spielerisch und effektiv.",
    rating: 5,
    avatar: "👩‍💻"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 px-4 bg-surface-light/30">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-montserrat font-black text-3xl md:text-4xl lg:text-5xl text-primary mb-6">
            Was unsere <span className="text-accent">Community</span> sagt
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto">
            Tausende junge Menschen haben bereits ihre Disziplin mit Parcipel gestärkt. 
            Hier sind ihre Geschichten.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="shadow-soft border-0 hover:shadow-medium transition-all duration-500 group animate-slide-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardContent className="p-6 relative">
                {/* Quote Icon */}
                <div className="absolute -top-4 left-6 w-8 h-8 bg-accent rounded-full flex items-center justify-center shadow-soft">
                  <Quote className="w-4 h-4 text-accent-foreground" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4 pt-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="font-inter text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-montserrat font-semibold text-primary">
                      {testimonial.name}
                    </div>
                    <div className="font-inter text-sm text-muted-foreground">
                      {testimonial.age}
                    </div>
                  </div>
                </div>

                {/* Decorative Element */}
                <div className="absolute bottom-0 right-0 w-16 h-16 bg-accent/5 rounded-full transform translate-x-6 translate-y-6 group-hover:scale-125 transition-transform duration-500"></div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="text-center mt-16 animate-fade-in">
          <div className="inline-flex items-center gap-6 bg-background/80 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-soft">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-accent text-accent" />
              <span className="font-montserrat font-bold text-xl text-primary">4.9</span>
              <span className="font-inter text-muted-foreground">App Store Rating</span>
            </div>
            <div className="w-px h-6 bg-border"></div>
            <div className="text-center">
              <span className="font-montserrat font-bold text-xl text-accent">10.000+</span>
              <span className="font-inter text-muted-foreground ml-2">Positive Bewertungen</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;