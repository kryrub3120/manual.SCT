import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const FAQ = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            FAQ
          </h1>
          <p className="text-lg text-dark-secondary">
            Najczęściej zadawane pytania i odpowiedzi.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="Jak rozpocząć pracę z systemem?">
            <p className="text-dark-secondary">
              Zarejestruj konto, skonfiguruj profil i dodaj pierwszych zawodników.
              Szczegółowy przewodnik znajdziesz w sekcji "Pierwsze kroki".
            </p>
          </Card>

          <Card title="Jakie urządzenia są potrzebne do pomiarów?">
            <p className="text-dark-secondary">
              Do podstawowych pomiarów wystarczy smartfon. Dla zaawansowanych analiz
              zalecamy profesjonalne urządzenia do analizy składu ciała.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};
