import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const Wprowadzenie = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Wprowadzenie
          </h1>
          <p className="text-lg text-dark-secondary">
            Witaj w instrukcji obsługi Soccer Talent Predictor - kompleksowego systemu do monitorowania
            i analizy rozwoju młodych piłkarzy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card
            title="Co to jest Soccer Talent Predictor?"
            subtitle="Poznaj możliwości systemu"
          >
            <p className="text-dark-secondary mb-4">
              Soccer Talent Predictor to nowoczesna platforma do kompleksowego monitorowania rozwoju
              młodych piłkarzy. System integruje dane z różnych modułów, aby zapewnić trenerom
              i rodzicom pełny obraz postępów zawodnika.
            </p>
            <ul className="text-dark-secondary space-y-2">
              <li>• Monitorowanie rozwoju fizycznego</li>
              <li>• Analiza wyników testów motorycznych</li>
              <li>• Śledzenie poziomu zmęczenia</li>
              <li>• Rejestracja kontuzji i urazów</li>
            </ul>
          </Card>

          <Card
            title="Dla kogo jest ten system?"
            subtitle="Rola użytkowników"
          >
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Trenerzy</h4>
                <p className="text-sm text-dark-secondary">
                  Kompleksowa analiza postępów zawodników, planowanie treningów,
                  identyfikacja talentów.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Rodzice</h4>
                <p className="text-sm text-dark-secondary">
                  Śledzenie rozwoju dziecka, komunikacja z trenerami,
                  monitorowanie zdrowia.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Zawodnicy</h4>
                <p className="text-sm text-dark-secondary">
                  Osobisty panel do śledzenia własnych postępów i celów.
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Card
          title="Sekcja ze screenshotami"
          subtitle="Przykładowe zrzuty ekranu systemu"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-dark-tertiary rounded-lg p-4 text-center">
              <div className="w-full h-32 bg-dark-secondary rounded mb-2 flex items-center justify-center">
                <span className="text-dark-tertiary">Dashboard</span>
              </div>
              <p className="text-sm text-dark-secondary">Główny panel systemu</p>
            </div>
            <div className="bg-dark-tertiary rounded-lg p-4 text-center">
              <div className="w-full h-32 bg-dark-secondary rounded mb-2 flex items-center justify-center">
                <span className="text-dark-tertiary">Raporty</span>
              </div>
              <p className="text-sm text-dark-secondary">Analizy i raporty</p>
            </div>
            <div className="bg-dark-tertiary rounded-lg p-4 text-center">
              <div className="w-full h-32 bg-dark-secondary rounded mb-2 flex items-center justify-center">
                <span className="text-dark-tertiary">Profile</span>
              </div>
              <p className="text-sm text-dark-secondary">Profile zawodników</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
