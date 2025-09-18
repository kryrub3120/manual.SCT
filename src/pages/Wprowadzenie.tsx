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
              <li>• Monitorowanie rozwoju fizycznego (wzrost, waga, skład ciała)</li>
              <li>• Testy motoryczne (szybkość, siła, wytrzymałość, technika)</li>
              <li>• Śledzenie zmęczenia i regeneracji</li>
              <li>• Rejestracja urazów i proces leczenia</li>
              <li>• Predykcje AI: potencjał i ryzyko kontuzji</li>
              <li>• Analityka i raporty (indywidualne i drużynowe)</li>
              <li>• Integracje z systemami zewnętrznymi</li>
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
                  Analiza postępów, planowanie treningów, identyfikacja talentów, komunikacja z rodzicami.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Rodzice</h4>
                <p className="text-sm text-dark-secondary">
                  Śledzenie rozwoju dziecka, kontakt z trenerami, dostęp do rekomendacji zdrowotnych.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Zawodnicy</h4>
                <p className="text-sm text-dark-secondary">
                  Osobisty panel do śledzenia postępów, celów i rekomendacji treningowych.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Eksperci</h4>
                <p className="text-sm text-dark-secondary">
                  Konsultacje online, przegląd danych i generowanie indywidualnych zaleceń.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Administratorzy klubowi</h4>
                <p className="text-sm text-dark-secondary">
                  Zarządzanie strukturą klubu, rolami, dostępem i pracą trenerów.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Administratorzy systemu</h4>
                <p className="text-sm text-dark-secondary">
                  Konfiguracja techniczna, bezpieczeństwo, pełny dostęp do systemu.
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Card title="Informacje o systemie" subtitle="Producent i dane kontaktowe">
          <div className="text-dark-secondary space-y-1">
            <p><span className="font-semibold text-dark-primary">Producent:</span> SportPredictor Sp. z o.o.</p>
            <p><span className="font-semibold text-dark-primary">Adres biura:</span> ul. Marii Curie-Skłodowskiej 12, 50-381 Wrocław</p>
            <p><span className="font-semibold text-dark-primary">Kontakt:</span> biuro@potencjaldosportu.pl</p>
          </div>
        </Card>

        <Card title="Cel systemu" subtitle="Najważniejsze założenia">
          <ul className="text-dark-secondary space-y-2">
            <li>• Wczesna identyfikacja talentów</li>
            <li>• Personalizacja treningu</li>
            <li>• Ograniczanie ryzyka kontuzji</li>
            <li>• Współpraca wszystkich ról w jednym systemie</li>
          </ul>
        </Card>

        <Card title="Moduły systemu" subtitle="Przegląd funkcjonalny">
          <ul className="text-dark-secondary space-y-2">
            <li>• Growth • Motor • Fatigue • Injuries • AI</li>
            <li>• Analityka i raporty • Baza danych • Subskrypcje</li>
            <li>• Integracje • Pomoc i wsparcie • Eksperci i szkolenia</li>
          </ul>
        </Card>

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
