import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const AGB = () => {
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
            Allgemeine Geschäftsbedingungen
          </h1>
          <p className="text-muted-foreground">
            Stand: {new Date().toLocaleDateString('de-DE')}
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-slate max-w-none">
          <div className="space-y-8">
            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">§ 1 Geltungsbereich</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Diese Allgemeinen Geschäftsbedingungen gelten für die Nutzung der mobilen Anwendung "Parcipel" 
                sowie aller damit verbundenen Dienste und Funktionen.
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">§ 2 Vertragspartner</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Vertragspartner für die Nutzung der App ist:<br />
                [Ihre Firmenangaben hier einfügen]
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">§ 3 Nutzung der App</h2>
              <div className="text-muted-foreground leading-relaxed space-y-3">
                <p>3.1 Die App dient zur spielerischen Entwicklung von Disziplin, Geduld und Selbstbeherrschung.</p>
                <p>3.2 Die Nutzung der App ist für Personen ab 13 Jahren gestattet.</p>
                <p>3.3 Der Nutzer verpflichtet sich, die App nur zu den vorgesehenen Zwecken zu verwenden.</p>
              </div>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">§ 4 Kosten und Zahlung</h2>
              <div className="text-muted-foreground leading-relaxed space-y-3">
                <p>4.1 Die Grundfunktionen der App sind kostenfrei nutzbar.</p>
                <p>4.2 Premium-Features können kostenpflichtig sein.</p>
                <p>4.3 Alle Preise verstehen sich inklusive der gesetzlichen Mehrwertsteuer.</p>
              </div>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">§ 5 Haftung</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Die Haftung für Schäden beschränkt sich auf Vorsatz und grobe Fahrlässigkeit, 
                soweit gesetzlich zulässig.
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">§ 6 Schlussbestimmungen</h2>
              <div className="text-muted-foreground leading-relaxed space-y-3">
                <p>6.1 Es gilt deutsches Recht.</p>
                <p>6.2 Erfüllungsort und Gerichtsstand ist [Ihr Standort].</p>
                <p>6.3 Sollten einzelne Bestimmungen unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AGB;