import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Smartphone, Star } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-primary via-primary to-primary-glow text-primary-foreground relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent/5 rounded-full blur-3xl scale-150"></div>
      </div>

      <div className="container mx-auto text-center relative z-10">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h2 className="font-montserrat font-black text-3xl md:text-4xl lg:text-6xl mb-6">
            Die Zukunft gehört den <span className="text-accent">Disziplinierten</span>
          </h2>
          <p className="font-inter text-lg md:text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8">
            Schließe dich über 10.000 jungen Menschen an, die bereits ihre Willenskraft 
            gestärkt haben. Starte heute deine Reise zu einem disziplinierteren Ich.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 animate-slide-up">
          {[
            { icon: Star, number: "10k+", label: "Aktive Nutzer" },
            { icon: ArrowRight, number: "500k+", label: "Challenges gemeistert" },
            { icon: Smartphone, number: "4.9", label: "App Store Rating" }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-accent" />
                </div>
                <div className="font-montserrat font-black text-3xl text-accent mb-2">
                  {stat.number}
                </div>
                <div className="font-inter text-primary-foreground/70">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 animate-slide-up delay-300">
          <Button 
            variant="hero" 
            size="xl"
            className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-accent hover:shadow-accent hover:glow-accent animate-glow-pulse"
          >
            Jetzt kostenlos starten
            <ArrowRight className="w-5 h-5" />
          </Button>
          
          <Button 
            variant="outline" 
            size="xl"
            className="border-2 border-accent/30 text-accent hover:bg-accent/10 hover:border-accent"
          >
            <Smartphone className="w-5 h-5" />
            App herunterladen
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-primary-foreground/60 animate-fade-in delay-500">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span>100% kostenlos zu starten</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span>Jederzeit kündbar</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span>Keine Kreditkarte erforderlich</span>
          </div>
        </div>

        {/* Bottom Quote */}
        <div className="mt-12 animate-fade-in delay-700">
          <blockquote className="font-inter text-lg italic text-primary-foreground/80 max-w-2xl mx-auto">
            "Disziplin ist der Schlüssel zwischen Träumen und Realität. 
            Parcipel öffnet dir diese Tür."
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default CTASection;