import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Impressum = () => {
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
            Impressum
          </h1>
        </div>

        {/* Content */}
        <div className="prose prose-slate max-w-none">
          <div className="space-y-8">
            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">Angaben gemäß § 5 TMG</h2>
              <div className="text-muted-foreground leading-relaxed space-y-2">
                <p>[Firmenname]</p>
                <p>[Straße und Hausnummer]</p>
                <p>[PLZ Ort]</p>
                <p>[Land]</p>
              </div>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">Kontakt</h2>
              <div className="text-muted-foreground leading-relaxed space-y-2">
                <p>Telefon: [Telefonnummer]</p>
                <p>E-Mail: [E-Mail-Adresse]</p>
              </div>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">Umsatzsteuer-ID</h2>
              <p className="text-muted-foreground leading-relaxed">
                Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
                [USt-IdNr.]
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
              <div className="text-muted-foreground leading-relaxed space-y-2">
                <p>[Name]</p>
                <p>[Straße und Hausnummer]</p>
                <p>[PLZ Ort]</p>
              </div>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">Streitschlichtung</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: 
                <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent/80 ml-1">
                  https://ec.europa.eu/consumers/odr/
                </a>
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer 
                Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">Haftung für Inhalte</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den 
                allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht 
                unter der Verpflichtung, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach 
                Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-bold text-xl text-primary mb-4">Haftung für Links</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. 
                Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der 
                verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Impressum;