import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const PierwszeKroki = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Pierwsze kroki
          </h1>
          <p className="text-lg text-dark-secondary">
            Jak rozpocząć pracę z Soccer Talent Predictor - przewodnik dla nowych użytkowników.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="1. Rejestracja konta">
            <p className="text-dark-secondary mb-4">
              Rozpocznij od utworzenia konta w systemie. Wybierz odpowiednią rolę:
              trener, rodzic lub zawodnik.
            </p>
            <ul className="text-dark-secondary space-y-1">
              <li>• Przejdź do strony rejestracji</li>
              <li>• Wypełnij wymagane dane</li>
              <li>• Potwierdź adres email</li>
              <li>• Zaczekaj na aktywację konta przez administratora</li>
            </ul>
          </Card>

          <Card title="2. Konfiguracja profilu">
            <p className="text-dark-secondary mb-4">
              Po aktywacji konta skonfiguruj swój profil i dodaj podstawowe informacje.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Dla trenerów:</h4>
                <ul className="text-sm text-dark-secondary space-y-1">
                  <li>• Dodaj informacje o klubie</li>
                  <li>• Skonfiguruj drużyny</li>
                  <li>• Zaproś zawodników</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-dark-primary mb-2">Dla rodziców:</h4>
                <ul className="text-sm text-dark-secondary space-y-1">
                  <li>• Dodaj dane dziecka</li>
                  <li>• Połącz z trenerem</li>
                  <li>• Skonfiguruj powiadomienia</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card title="3. Pierwsze logowanie">
            <p className="text-dark-secondary mb-4">
              Zaloguj się do systemu i zapoznaj się z interfejsem.
            </p>
            <div className="bg-dark-tertiary rounded-lg p-4">
              <p className="text-sm text-dark-secondary">
                Po zalogowaniu zostaniesz przekierowany do dashboardu, gdzie znajdziesz
                wszystkie dostępne moduły i funkcje systemu.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
