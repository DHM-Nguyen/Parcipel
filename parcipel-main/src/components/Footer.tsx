import React from 'react';
import { Button } from '@/components/ui/button';
import { Mail, Instagram, Twitter, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border/50">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-6">
              <h3 className="font-montserrat font-black text-2xl text-primary mb-2">
                Parcipel
              </h3>
              <p className="font-inter text-muted-foreground leading-relaxed max-w-md">
                Die spielerische App für mehr Disziplin, Geduld und Selbstbeherrschung. 
                Entwickle mit täglichen Challenges dein bestes Selbst.
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Mail, href: "#", label: "E-Mail" }
              ].map((social, index) => {
                const Icon = social.icon;
                return (
                  <Button
                    key={index}
                    variant="ghost"
                    size="icon"
                    className="hover:bg-accent/10 hover:text-accent transition-colors duration-300"
                    asChild
                  >
                    <a href={social.href} aria-label={social.label}>
                      <Icon className="w-5 h-5" />
                    </a>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-montserrat font-bold text-primary mb-4">Product</h4>
            <ul className="space-y-2">
              {[
                "Features",
                "Pricing", 
                "Download",
                "Roadmap",
                "Changelog"
              ].map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="font-inter text-muted-foreground hover:text-accent transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-montserrat font-bold text-primary mb-4">Support</h4>
            <ul className="space-y-2">
              {[
                "Help Center",
                "Community",
                "Contact",
                "Bug Report",
                "Feature Request"
              ].map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="font-inter text-muted-foreground hover:text-accent transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-border/50 bg-surface-light/30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Legal Links */}
            <div className="flex flex-wrap gap-4 md:gap-6 text-sm justify-center md:justify-start">
              <a href="/impressum" className="font-inter text-muted-foreground hover:text-accent transition-colors duration-300">
                Impressum
              </a>
              <a href="/datenschutz" className="font-inter text-muted-foreground hover:text-accent transition-colors duration-300">
                Datenschutz
              </a>
              <a href="/agb" className="font-inter text-muted-foreground hover:text-accent transition-colors duration-300">
                AGB
              </a>
            </div>

            {/* Copyright */}
            <div className="font-inter text-sm text-muted-foreground">
              © 2024 Parcipel. Alle Rechte vorbehalten.
            </div>
          </div>

          {/* Agency Credit */}
          <div className="mt-6 pt-6 border-t border-border/30 text-center">
            <div className="mb-4">
              <p className="font-inter text-sm text-muted-foreground mb-2">
                Professionelles Webdesign & Entwicklung von{' '}
                <a 
                  href="https://agentur-rm.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80 transition-colors duration-300 font-medium"
                >
                  Ruhwinkel & Mullen
                </a>
              </p>
              <p className="font-inter text-xs text-muted-foreground/80">
                Moderne Websites • Apps • E-Commerce • Branding
              </p>
            </div>
          </div>

          {/* Made with Love */}
          <div className="mt-4 text-center">
            <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              Made with
              <Heart className="w-4 h-4 text-accent fill-accent" />
              for the next generation
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;