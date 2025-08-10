import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Focus, Clock, Zap, Award } from 'lucide-react';

const benefits = [
  {
    icon: Focus,
    title: "Mehr Fokus",
    description: "Lerne, deine Aufmerksamkeit gezielt zu lenken und Ablenkungen zu widerstehen.",
    gradient: "bg-gradient-to-br from-accent/20 to-accent/5"
  },
  {
    icon: Clock,
    title: "Besseres Zeitmanagement",
    description: "Entwickle Routinen und Gewohnheiten, die deine Produktivität nachhaltig steigern.",
    gradient: "bg-gradient-to-br from-primary/20 to-primary/5"
  },
  {
    icon: Zap,
    title: "Stärkung deiner Willenskraft",
    description: "Trainiere deinen mentalen Muskel und werde zur besten Version deiner selbst.",
    gradient: "bg-gradient-to-br from-accent/20 to-accent/5"
  },
  {
    icon: Award,
    title: "Belohnung durch Fortschritt & Badges",
    description: "Erhalte sofortiges Feedback und sammle Erfolge, die dich langfristig motivieren.",
    gradient: "bg-gradient-to-br from-primary/20 to-primary/5"
  }
];

const BenefitsSection = () => {
  return (
    <section className="py-20 px-4 bg-surface-light/30">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-montserrat font-black text-3xl md:text-4xl lg:text-5xl text-primary mb-6">
            Warum <span className="text-accent">Parcipel</span> funktioniert
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-3xl mx-auto">
            Wissenschaftlich fundierte Methoden treffen auf moderne Gamification. 
            Entdecke, wie Parcipel dein Leben nachhaltig verbessert.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index}
                className="group hover:shadow-medium transition-all duration-500 border-0 shadow-soft overflow-hidden animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-6 relative">
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 ${benefit.gradient} opacity-50 group-hover:opacity-70 transition-opacity duration-300`}></div>
                  
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>

                    {/* Title */}
                    <h3 className="font-montserrat font-bold text-lg text-primary mb-3">
                      {benefit.title}
                    </h3>

                    {/* Description */}
                    <p className="font-inter text-muted-foreground text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>

                  {/* Decorative Element */}
                  <div className="absolute bottom-0 right-0 w-20 h-20 bg-accent/5 rounded-full transform translate-x-8 translate-y-8 group-hover:scale-125 transition-transform duration-500"></div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Statistics Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "78%", label: "Verbesserte Produktivität" },
            { number: "85%", label: "Gestärkte Willenskraft" },
            { number: "92%", label: "Bessere Gewohnheiten" },
            { number: "96%", label: "Zufriedenere Nutzer" }
          ].map((stat, index) => (
            <div 
              key={index} 
              className="text-center p-6 animate-fade-in"
              style={{ animationDelay: `${600 + index * 100}ms` }}
            >
              <div className="font-montserrat font-black text-3xl text-accent mb-2">
                {stat.number}
              </div>
              <div className="font-inter text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;