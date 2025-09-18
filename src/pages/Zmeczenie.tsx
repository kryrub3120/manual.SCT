import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const Zmęczenie = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Zmęczenie (Fatigue)
          </h1>
          <p className="text-lg text-dark-secondary">
            Monitorowanie poziomu zmęczenia i regeneracji zawodników.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="Wskaźniki zmęczenia">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-dark-primary mb-3">Subiektywne wskaźniki:</h4>
                <ul className="text-sm text-dark-secondary space-y-2">
                  <li>• Samoocena poziomu energii</li>
                  <li>• Jakość snu</li>
                  <li>• Poziom stresu</li>
                  <li>• Ból mięśni</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-3">Obiektywne wskaźniki:</h4>
                <ul className="text-sm text-dark-secondary space-y-2">
                  <li>• Częstotliwość serca spoczynkowa</li>
                  <li>• Jakość regeneracji</li>
                  <li>• Wydajność treningowa</li>
                  <li>• Parametry biochemiczne</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card title="System wczesnego ostrzegania">
            <p className="text-dark-secondary mb-4">
              Automatyczne wykrywanie objawów przetrenowania i zalecenia odpoczynku.
            </p>
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
              <h4 className="font-semibold text-accent mb-2">Poziomy alertów:</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-dark-secondary">Wysokie zmęczenie - zalecany odpoczynek</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-dark-secondary">Przetrenowanie - natychmiastowy odpoczynek</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
