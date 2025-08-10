import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Star, Trophy, Target, Flame, Crown, Gamepad2 } from 'lucide-react';

const GamificationSection = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-montserrat font-black text-3xl md:text-4xl lg:text-5xl text-primary mb-6">
            <span className="text-accent">Gamification</span> macht den Unterschied
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-3xl mx-auto">
            Parcipel macht Selbstdisziplin zu einem Spiel, das du gewinnen willst. 
            Sammle Erfahrungspunkte, schalte Achievements frei und steige in neue Level auf.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Game Features */}
          <div className="space-y-8 animate-slide-up">
            {/* Level System */}
            <Card className="shadow-soft border-0 hover:shadow-medium transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Crown className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-montserrat font-bold text-lg text-primary">Level System</h3>
                    <p className="font-inter text-sm text-muted-foreground">Disziplin-Meister Level 12</p>
                  </div>
                  <Badge variant="secondary" className="ml-auto bg-accent text-accent-foreground">
                    2.847 XP
                  </Badge>
                </div>
                <Progress value={75} className="h-3 mb-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>2.847 / 3.200 XP</span>
                  <span>353 XP bis Level 13</span>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="shadow-soft border-0 hover:shadow-medium transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-montserrat font-bold text-lg text-primary">Achievements</h3>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { icon: Flame, color: "text-orange-500", unlocked: true },
                    { icon: Target, color: "text-accent", unlocked: true },
                    { icon: Star, color: "text-yellow-500", unlocked: true },
                    { icon: Trophy, color: "text-muted-foreground", unlocked: false }
                  ].map((achievement, index) => {
                    const Icon = achievement.icon;
                    return (
                      <div 
                        key={index}
                        className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          achievement.unlocked 
                            ? 'bg-accent/10 shadow-soft' 
                            : 'bg-muted/20'
                        }`}
                      >
                        <Icon className={`w-6 h-6 ${achievement.color}`} />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Current Challenge */}
            <Card className="shadow-soft border-0 hover:shadow-medium transition-all duration-300 bg-gradient-to-r from-accent/5 to-primary/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                    <Gamepad2 className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-montserrat font-bold text-lg text-primary">Aktuelle Challenge</h3>
                    <p className="font-inter text-sm text-muted-foreground">30 Tage Morgenroutine</p>
                  </div>
                </div>
                <Progress value={60} className="h-3 mb-3" />
                <div className="flex justify-between items-center">
                  <span className="font-inter text-sm text-muted-foreground">18 von 30 Tagen</span>
                  <Badge variant="secondary" className="bg-accent/20 text-accent">
                    +50 XP täglich
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Features List */}
          <div className="space-y-6 animate-slide-up delay-300">
            <div className="mb-8">
              <h3 className="font-montserrat font-bold text-2xl text-primary mb-4">
                Spielerische Motivation
              </h3>
              <p className="font-inter text-muted-foreground">
                Unser durchdachtes Belohnungssystem sorgt dafür, dass du langfristig am Ball bleibst 
                und deine Ziele erreichst.
              </p>
            </div>

            {[
              {
                icon: Star,
                title: "Erfahrungspunkte sammeln",
                description: "Jede absolvierte Challenge bringt dir wertvolle XP ein."
              },
              {
                icon: Trophy,
                title: "Achievements freischalten", 
                description: "Sammle einzigartige Auszeichnungen für besondere Leistungen."
              },
              {
                icon: Crown,
                title: "Level aufsteigen",
                description: "Werde zum Disziplin-Meister und schalte neue Inhalte frei."
              },
              {
                icon: Flame,
                title: "Streaks beibehalten",
                description: "Halte deine Erfolgsserie am Leben und werde zur Gewohnheits-Maschine."
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-surface-light/50 transition-colors duration-300">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-montserrat font-semibold text-primary mb-1">
                      {feature.title}
                    </h4>
                    <p className="font-inter text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}

            <Button variant="primary" size="lg" className="w-full mt-8">
              Jetzt spielerisch starten
              <Gamepad2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GamificationSection;