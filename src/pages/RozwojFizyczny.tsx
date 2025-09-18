import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const RozwojFizyczny = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Rozwój fizyczny (Growth)
          </h1>
          <p className="text-lg text-dark-secondary">
            Moduł monitorowania rozwoju fizycznego zawodników - wzrost, waga, skład ciała.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="Funkcjonalności modułu">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Pomiar wzrostu</h4>
                <p className="text-sm text-dark-secondary mb-3">
                  Regularne mierzenie wzrostu zawodników z wykresami postępów.
                </p>
                <ul className="text-sm text-dark-secondary space-y-1">
                  <li>• Automatyczne wykresy wzrostu</li>
                  <li>• Porównania z normami wiekowymi</li>
                  <li>• Historia pomiarów</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Pomiar wagi</h4>
                <p className="text-sm text-dark-secondary mb-3">
                  Śledzenie zmian wagi ciała z analizą trendów.
                </p>
                <ul className="text-sm text-dark-secondary space-y-1">
                  <li>• Wykresy zmian wagi</li>
                  <li>• BMI i wskaźniki</li>
                  <li>• Alerty przy znacznych zmianach</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card title="Skład ciała">
            <p className="text-dark-secondary mb-4">
              Zaawansowana analiza składu ciała przy użyciu profesjonalnych urządzeń.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-white font-bold">BF%</span>
                </div>
                <h4 className="font-semibold text-dark-primary">Tłuszcz</h4>
                <p className="text-sm text-dark-secondary">Procentowa zawartość tkanki tłuszczowej</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-white font-bold">MM</span>
                </div>
                <h4 className="font-semibold text-dark-primary">Mięśnie</h4>
                <p className="text-sm text-dark-secondary">Masa mięśniowa</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-white font-bold">H2O</span>
                </div>
                <h4 className="font-semibold text-dark-primary">Woda</h4>
                <p className="text-sm text-dark-secondary">Zawartość wody w organizmie</p>
              </div>
            </div>
          </Card>

          <Card title="Raporty i analizy">
            <p className="text-dark-secondary mb-4">
              Kompleksowe raporty rozwoju fizycznego z rekomendacjami.
            </p>
            <div className="bg-dark-tertiary rounded-lg p-4">
              <h4 className="font-semibold text-dark-primary mb-2">Dostępne raporty:</h4>
              <ul className="text-sm text-dark-secondary space-y-1">
                <li>• Raport miesięczny rozwoju</li>
                <li>• Analiza trendów rocznych</li>
                <li>• Porównania z grupą rówieśniczą</li>
                <li>• Rekomendacje treningowe</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
