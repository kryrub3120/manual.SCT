import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const Kontuzje = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Kontuzje (Injuries)
          </h1>
          <p className="text-lg text-dark-secondary">
            Rejestracja, monitorowanie i zarządzanie kontuzjami zawodników.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="Rejestracja kontuzji">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-dark-primary mb-3">Dane podstawowe:</h4>
                <ul className="text-sm text-dark-secondary space-y-1">
                  <li>• Data i czas wystąpienia</li>
                  <li>• Miejsce kontuzji</li>
                  <li>• Rodzaj urazu</li>
                  <li>• Stopień ciężkości</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-3">Opis zdarzenia:</h4>
                <ul className="text-sm text-dark-secondary space-y-1">
                  <li>• Okoliczności powstania</li>
                  <li>• Objawy</li>
                  <li>• Pierwsza pomoc</li>
                  <li>• Diagnoza lekarska</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card title="Proces leczenia">
            <p className="text-dark-secondary mb-4">
              Śledzenie postępów leczenia i rehabilitacji.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
                <div>
                  <h4 className="font-semibold text-dark-primary">Diagnoza</h4>
                  <p className="text-sm text-dark-secondary">Wizyta u lekarza specjalisty</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
                <div>
                  <h4 className="font-semibold text-dark-primary">Leczenie</h4>
                  <p className="text-sm text-dark-secondary">Terapia i rehabilitacja</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
                <div>
                  <h4 className="font-semibold text-dark-primary">Powrót do gry</h4>
                  <p className="text-sm text-dark-secondary">Stopniowy powrót do treningów</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
