import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const BezpieczenstwoIRODO = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Bezpieczeństwo i RODO
          </h1>
          <p className="text-lg text-dark-secondary">
            Informacje o bezpieczeństwie danych i zgodności z RODO.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="Ochrona danych osobowych">
            <p className="text-dark-secondary mb-4">
              Dbamy o bezpieczeństwo danych wszystkich użytkowników zgodnie z RODO.
            </p>
            <ul className="text-dark-secondary space-y-2">
              <li>• Szyfrowanie danych w trakcie transmisji i przechowywania</li>
              <li>• Regularne audyty bezpieczeństwa</li>
              <li>• Ograniczony dostęp do danych wrażliwych</li>
              <li>• Anonimizacja danych w raportach</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};
