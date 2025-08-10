import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Trophy, TrendingUp, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: Target,
    title: "Challenge auswählen",
    description: "Wähle aus hunderten von Herausforderungen die perfekte für dein Ziel aus.",
    color: "text-accent",
    bgColor: "bg-accent/10"
  },
  {
    icon: CheckCircle,
    title: "Täglich meistern & Punkte sammeln",
    description: "Absolviere deine täglichen Aufgaben und sammle dabei wertvolle Erfahrungspunkte.",
    color: "text-primary",
    bgColor: "bg-primary/10"
  },
  {
    icon: TrendingUp,
    title: "Reflektieren & Leveln",
    description: "Reflektiere deine Fortschritte und steige in neue Level auf.",
    color: "text-accent",
    bgColor: "bg-accent/10"
  }
];

const HowItWorksSection = () => {
  return (
    <section className="py-12 md:py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in px-4">
          <h2 className="font-montserrat font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary mb-4 md:mb-6">
            So funktioniert <span className="text-accent">Parcipel</span>
          </h2>
          <p className="font-inter text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            In nur drei einfachen Schritten zu mehr Disziplin und Selbstbeherrschung. 
            Unser bewährtes System macht den Unterschied.
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-6 md:gap-8 relative">
          {/* Connection Lines - Hidden on mobile */}
          <div className="hidden md:block absolute top-1/2 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-accent via-primary to-accent opacity-30 transform -translate-y-1/2"></div>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card 
                  key={index} 
                  className="relative group hover:shadow-medium transition-all duration-500 border-0 shadow-soft animate-slide-up"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                <CardContent className="p-6 md:p-8 text-center">
                  {/* Step Number */}
                  <div className="absolute -top-3 md:-top-4 left-1/2 transform -translate-x-1/2 w-6 h-6 md:w-8 md:h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-montserrat font-bold text-xs md:text-sm shadow-soft">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className={`${step.bgColor} w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 md:w-8 md:h-8 ${step.color}`} />
                  </div>

                  {/* Content */}
                  <h3 className="font-montserrat font-bold text-lg md:text-xl text-primary mb-3 md:mb-4">
                    {step.title}
                  </h3>
                  <p className="font-inter text-sm md:text-base text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 md:mt-16 animate-fade-in px-4">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-4 md:px-6 py-2 md:py-3 rounded-full">
            <Trophy className="w-4 h-4 md:w-5 md:h-5 text-accent" />
            <span className="font-inter text-sm md:text-base text-primary font-medium">
              Über 500.000 erfolgreich abgeschlossene Challenges
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;