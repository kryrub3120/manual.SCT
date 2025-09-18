import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const AktualizacjeSystemu = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Aktualizacje systemu
          </h1>
          <p className="text-lg text-dark-secondary">
            Historia zmian i nowe funkcje w Soccer Talent Predictor.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="Najnowsza wersja - v2.1.0">
            <div className="mb-4">
              <span className="bg-accent text-white px-2 py-1 rounded text-sm font-medium">
                Wersja aktualna
              </span>
            </div>
            <h4 className="font-semibold text-dark-primary mb-2">Nowe funkcje:</h4>
            <ul className="text-dark-secondary space-y-1">
              <li>• Ulepszony moduł predykcji AI</li>
              <li>• Nowe wskaźniki zmęczenia</li>
              <li>• Zaawansowane raporty porównawcze</li>
              <li>• Integracja z urządzeniami fitness</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};
