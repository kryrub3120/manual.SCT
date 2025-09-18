import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const BazaDanych = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Baza Danych
          </h1>
          <p className="text-lg text-dark-secondary">
            Zarządzanie danymi zawodników, drużyn i instytucji sportowych.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="Struktura danych">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-dark-primary mb-3">Zawodnicy:</h4>
                <ul className="text-sm text-dark-secondary space-y-1">
                  <li>• Dane osobowe</li>
                  <li>• Historia rozwoju</li>
                  <li>• Wyniki testów</li>
                  <li>• Kontuzje i leczenie</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-3">Drużyny:</h4>
                <ul className="text-sm text-dark-secondary space-y-1">
                  <li>• Skład drużyny</li>
                  <li>• Treningi i mecze</li>
                  <li>• Statystyki drużynowe</li>
                  <li>• Cele i plany</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
