import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const WsparcieIKontakt = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Wsparcie i Kontakt
          </h1>
          <p className="text-lg text-dark-secondary">
            Jak uzyskać pomoc i wsparcie techniczne.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="Formy kontaktu">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Email wsparcia:</h4>
                <p className="text-dark-secondary">support@soccertalentpredictor.pl</p>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Czas odpowiedzi:</h4>
                <p className="text-dark-secondary">24-48 godzin</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
