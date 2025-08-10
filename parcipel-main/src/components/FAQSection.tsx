import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "Ist Parcipel kostenlos?",
    answer: "Ja! Parcipel bietet eine umfangreiche kostenlose Version mit vielen Challenges und Features. Für erweiterte Funktionen und Premium-Inhalte bieten wir auch ein optionales Abo an."
  },
  {
    question: "Für wen ist Parcipel gedacht?",
    answer: "Parcipel richtet sich an junge Menschen zwischen 16 und 30 Jahren, die ihre Selbstdisziplin, Geduld und Willenskraft stärken möchten. Perfekt für Studierende, Azubis und Young Professionals."
  },
  {
    question: "Wie unterscheidet sich Parcipel von anderen Motivations-Apps?",
    answer: "Parcipel setzt auf wissenschaftlich fundierte Gamification-Prinzipien und macht Selbstdisziplin zu einem spannenden Spiel. Unser Fokus liegt auf nachhaltiger Gewohnheitsbildung, nicht nur auf kurzfristiger Motivation."
  },
  {
    question: "Welche Art von Challenges gibt es?",
    answer: "Von Morgenroutinen über Lerngewohnheiten bis hin zu Fitness-Challenges - wir bieten hunderte verschiedene Herausforderungen in Kategorien wie Produktivität, Gesundheit, Mindfulness und persönliche Entwicklung."
  },
  {
    question: "Funktioniert Parcipel auch offline?",
    answer: "Viele Features von Parcipel funktionieren offline. Du kannst deine Challenges verfolgen und Fortschritte dokumentieren. Für die Synchronisation und Community-Features benötigst du eine Internetverbindung."
  },
  {
    question: "Gibt es eine Community oder Freunde-Feature?",
    answer: "Ja! Du kannst dich mit Freunden vernetzen, gemeinsame Challenges absolvieren und euch gegenseitig motivieren. Unsere Community-Features machen die Reise zur besseren Selbstdisziplin zu einem sozialen Erlebnis."
  }
];

const FAQSection = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-3xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-8 h-8 text-accent" />
          </div>
          <h2 className="font-montserrat font-black text-3xl md:text-4xl lg:text-5xl text-primary mb-6">
            Häufig gestellte <span className="text-accent">Fragen</span>
          </h2>
          <p className="font-inter text-lg text-muted-foreground">
            Alles was du über Parcipel wissen musst. Sollte deine Frage nicht dabei sein, 
            kontaktiere uns gerne direkt.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="animate-slide-up">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border-0 bg-surface-light/50 rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 px-6"
              >
                <AccordionTrigger className="font-montserrat font-semibold text-left text-primary hover:text-accent transition-colors duration-300 py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-inter text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12 animate-fade-in">
          <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-8">
            <h3 className="font-montserrat font-bold text-xl text-primary mb-4">
              Noch Fragen offen?
            </h3>
            <p className="font-inter text-muted-foreground mb-6">
              Unser Support-Team hilft dir gerne weiter. Wir antworten meist innerhalb von 24 Stunden.
            </p>
            <a 
              href="mailto:support@parcipel.com" 
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-lg font-montserrat font-semibold hover:scale-105 transition-transform duration-300 shadow-soft"
            >
              Kontakt aufnehmen
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;