import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const TestyMotoryczne = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Testy Motoryczne (Motor)
          </h1>
          <p className="text-lg text-dark-secondary">
            Kompleksowa ocena umiejętności motorycznych i sprawności fizycznej zawodników.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="Rodzaje testów">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-dark-tertiary rounded-lg p-4">
                <h4 className="font-semibold text-dark-primary mb-2">Szybkość</h4>
                <p className="text-sm text-dark-secondary">Testy sprintu, reakcji</p>
              </div>
              <div className="bg-dark-tertiary rounded-lg p-4">
                <h4 className="font-semibold text-dark-primary mb-2">Siła</h4>
                <p className="text-sm text-dark-secondary">Testy siły mięśniowej</p>
              </div>
              <div className="bg-dark-tertiary rounded-lg p-4">
                <h4 className="font-semibold text-dark-primary mb-2">Wytrzymałość</h4>
                <p className="text-sm text-dark-secondary">Testy kondycyjne</p>
              </div>
              <div className="bg-dark-tertiary rounded-lg p-4">
                <h4 className="font-semibold text-dark-primary mb-2">Zręczność</h4>
                <p className="text-sm text-dark-secondary">Testy koordynacji</p>
              </div>
              <div className="bg-dark-tertiary rounded-lg p-4">
                <h4 className="font-semibold text-dark-primary mb-2">Technika</h4>
                <p className="text-sm text-dark-secondary">Umiejętności piłkarskie</p>
              </div>
              <div className="bg-dark-tertiary rounded-lg p-4">
                <h4 className="font-semibold text-dark-primary mb-2">Taktyka</h4>
                <p className="text-sm text-dark-secondary">Rozumienie gry</p>
              </div>
            </div>
          </Card>

          <Card title="Przeprowadzanie testów">
            <p className="text-dark-secondary mb-4">
              Standardowe procedury i narzędzia do przeprowadzania testów motorycznych.
            </p>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Przygotowanie:</h4>
                <ul className="text-sm text-dark-secondary space-y-1 ml-4">
                  <li>• Rozgrzewka zawodników</li>
                  <li>• Przygotowanie sprzętu</li>
                  <li>• Kalibracja urządzeń</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Przeprowadzenie:</h4>
                <ul className="text-sm text-dark-secondary space-y-1 ml-4">
                  <li>• Demonstracja ćwiczenia</li>
                  <li>• Próby treningowe</li>
                  <li>• Rejestrowanie wyników</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
