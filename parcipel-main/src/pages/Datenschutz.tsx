import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Datenschutz = () => {
  return (
    <div className="min-h-screen bg-background mobile-safe-area">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link to="/">
            <Button variant="ghost" className="mb-4 p-0 h-auto">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Zurück zur Startseite
            </Button>
          </Link>
          <h1 className="font-montserrat font-black text-3xl md:text-4xl text-primary mb-4">
            Datenschutzerklärung
          </h1>
          <p className="text-muted-foreground">
            Stand: {new Date().toLocaleDateString('de-DE')}
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-slate max-w-none">
          <div className="space-y-8">
            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">1. Datenschutz auf einen Blick</h2>
              <h3 className="font-montserrat font-semibold text-lg text-primary mb-3">Allgemeine Hinweise</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten 
                passiert, wenn Sie unsere App nutzen. Personenbezogene Daten sind alle Daten, 
                mit denen Sie persönlich identifiziert werden können.
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">2. Datenerfassung in unserer App</h2>
              <h3 className="font-montserrat font-semibold text-lg text-primary mb-3">Welche Daten erfassen wir?</h3>
              <div className="text-muted-foreground leading-relaxed space-y-3">
                <p>• Nutzungsdaten (Challenges, Fortschritt, Statistiken)</p>
                <p>• Geräteinformationen (Betriebssystem, App-Version)</p>
                <p>• Optional: E-Mail-Adresse für Account-Erstellung</p>
              </div>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">3. Wofür nutzen wir Ihre Daten?</h2>
              <div className="text-muted-foreground leading-relaxed space-y-3">
                <p>• Bereitstellung der App-Funktionen</p>
                <p>• Speicherung Ihres Fortschritts</p>
                <p>• Verbesserung der App-Erfahrung</p>
                <p>• Technischer Support</p>
              </div>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">4. Ihre Rechte</h2>
              <div className="text-muted-foreground leading-relaxed space-y-3">
                <p>Sie haben jederzeit das Recht:</p>
                <p>• Auskunft über Ihre gespeicherten Daten zu erhalten</p>
                <p>• Berichtigung unrichtiger Daten zu verlangen</p>
                <p>• Löschung Ihrer Daten zu beantragen</p>
                <p>• Datenübertragbarkeit zu fordern</p>
                <p>• Der Datenverarbeitung zu widersprechen</p>
              </div>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">5. Datensicherheit</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Wir verwenden angemessene technische und organisatorische Sicherheitsmaßnahmen, 
                um Ihre Daten vor unbefugtem Zugriff, Verlust oder Missbrauch zu schützen.
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">6. Kontakt</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Bei Fragen zum Datenschutz wenden Sie sich an:<br />
                [Ihre Kontaktdaten hier einfügen]
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Datenschutz;