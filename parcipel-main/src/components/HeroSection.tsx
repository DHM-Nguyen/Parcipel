import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Smartphone } from 'lucide-react';


const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-surface px-4 py-12 sm:py-16 md:py-20 pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-64 md:w-72 h-64 md:h-72 bg-accent/10 rounded-full blur-3xl animate-float lg:top-1/4 lg:left-1/4 lg:translate-x-0"></div>
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-72 md:w-96 h-72 md:h-96 bg-primary/5 rounded-full blur-3xl animate-float delay-1000 lg:bottom-1/4 lg:right-1/4 lg:left-auto lg:translate-x-0"></div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center justify-items-center relative z-10 w-full">
        {/* Text Content */}
        <div className="text-center lg:text-left animate-fade-in px-2 sm:px-4">
          <h1 className="font-montserrat font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-primary leading-tight mb-4 md:mb-6">
            Disziplin. Geduld. Selbstbeherrschung –{' '}
            <span className="text-accent">spielerisch gemeistert.</span>
          </h1>
          
          <p className="font-inter text-base sm:text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 max-w-2xl mx-auto lg:mx-0">
            Parcipel hilft dir, mit täglichen Challenges dein bestes Selbst zu werden. 
            Entwickle Willenskraft durch Gamification und erreiche deine Ziele spielend leicht.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-8">
            <Button 
              variant="hero" 
              size="xl" 
              className="animate-glow-pulse w-full sm:w-auto text-sm sm:text-base"
            >
              Jetzt kostenlos starten
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
            
            <Button 
              variant="secondary_custom" 
              size="xl"
              className="border-2 w-full sm:w-auto text-sm sm:text-base"
            >
              <Smartphone className="w-4 h-4 sm:w-5 sm:h-5" />
              App herunterladen
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8 justify-center lg:justify-start text-center">
            <div className="animate-slide-up delay-300">
              <div className="font-montserrat font-bold text-lg sm:text-xl md:text-2xl text-accent">10k+</div>
              <div className="font-inter text-xs sm:text-sm text-muted-foreground">Aktive Nutzer</div>
            </div>
            <div className="animate-slide-up delay-500">
              <div className="font-montserrat font-bold text-lg sm:text-xl md:text-2xl text-accent">500k+</div>
              <div className="font-inter text-xs sm:text-sm text-muted-foreground">Challenges gemeistert</div>
            </div>
            <div className="animate-slide-up delay-700">
              <div className="font-montserrat font-bold text-lg sm:text-xl md:text-2xl text-accent">95%</div>
              <div className="font-inter text-xs sm:text-sm text-muted-foreground">Erfolgsrate</div>
            </div>
          </div>
        </div>

        {/* Phone Mockup */}
        <div className="flex justify-center lg:justify-end w-full animate-slide-up mt-6 sm:mt-8 lg:mt-0">
          <div className="relative mx-auto lg:mx-0">
            <div className="absolute inset-0 bg-accent/20 rounded-3xl blur-2xl transform rotate-6 animate-glow-pulse"></div>
            <img 
              src="/lovable-uploads/26f9b2c7-c9ac-4f4e-b027-719074d4ff30.png"
              alt="Parcipel App Mockup" 
              className="relative z-10 w-48 sm:w-64 md:w-80 lg:w-96 h-auto drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Hidden on mobile */}
      <div className="hidden sm:block absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex justify-center">
          <div className="w-1 h-3 bg-accent rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;