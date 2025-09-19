import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';
import { ManualImage } from '../components/ManualImage';
import { RoleTabs } from '../components/RoleTabs';
import { useEffect } from 'react';

export const PierwszeKroki = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const scrollToHash = () => {
      const hash = window.location.hash?.slice(1);
      if (!hash) return;
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView();
    };
    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    return () => window.removeEventListener('hashchange', scrollToHash);
  }, []);
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Pierwsze kroki — Rejestracja i konfiguracja konta
          </h1>
          <p className="text-lg text-dark-secondary">
            Proces rejestracji w Soccer Talent Predictor jest prosty i składa się z kilku kroków. Poniżej instrukcja z podglądem ekranów.
          </p>
        </div>

        <div className="space-y-6">
          <div id="rejestracja" className="anchor-offset" />
          <Card title="1. Wejście na stronę logowania/rejestracji">
            <p className="text-dark-secondary">
              Wejdź na: <b>app.potencjaldosportu.pl</b>. Na ekranie powitalnym wybierz „Zaloguj się” lub „Zarejestruj się”.
            </p>
            <ManualImage
              name="registration_1.png"
              alt="Ekran powitalny z przyciskiem Zaloguj się / Zarejestruj się"
              className="mt-4 rounded-lg border border-dark-tertiary"
            />
          </Card>

          <Card title="2. Formularz logowania">
            <ul className="text-dark-secondary space-y-1">
              <li>• Masz już konto? Podaj adres email i hasło, kliknij „Zaloguj się”.</li>
              <li>• Nie masz konta? Wybierz „Zarejestruj się”.</li>
            </ul>
            <ManualImage
              name="registration_2.png"
              alt="Formularz logowania"
              className="mt-4 rounded-lg border border-dark-tertiary"
            />
          </Card>

          <Card title="3. Formularz rejestracji — wybór roli">
            <p className="text-dark-secondary mb-2">
              Wprowadź adres email, wybierz rolę i ustaw hasło:
            </p>
            <ul className="text-dark-secondary space-y-1">
              <li>• Zawodnik — dla aktywnych sportowców</li>
              <li>• Trener — dla trenerów i instruktorów</li>
              <li>• Rodzic — dla rodziców młodych sportowców</li>
              <li>• Administrator Klubowy — dla zarządzających klubem</li>
            </ul>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <ManualImage
                name="registration_3.png"
                alt="Formularz rejestracji — wybór roli, widok 1"
                className="rounded-lg border border-dark-tertiary"
              />
              <ManualImage
                name="registration_4.png"
                alt="Formularz rejestracji — wybór roli, widok 2"
                className="rounded-lg border border-dark-tertiary"
              />
            </div>
          </Card>

          <Card title="4. Potwierdzenie rejestracji">
            <ul className="text-dark-secondary space-y-1">
              <li>• Po utworzeniu konta otrzymasz wiadomość aktywacyjną.</li>
              <li>• Kliknij link w mailu, by dokończyć proces.</li>
            </ul>
            <ManualImage
              name="registration_5.png"
              alt="Konto utworzone — modal z instrukcją aktywacji na email"
              className="mt-4 rounded-lg border border-dark-tertiary"
            />
          </Card>

          <Card title="5. Konfiguracja profilu — dane podstawowe">
            <p className="text-dark-secondary">Po aktywacji uzupełnij podstawowe informacje:</p>
            <ul className="text-dark-secondary space-y-1">
              <li>• Pozycja na boisku</li>
              <li>• Wzrost i waga</li>
              <li>• Data urodzenia (minimalny wiek: 8 lat)</li>
            </ul>
            <ManualImage
              name="registration_6.png"
              alt="Konfiguracja profilu — podstawowe informacje"
              className="mt-4 rounded-lg border border-dark-tertiary"
            />
          </Card>

          <Card title="6. Konfiguracja profilu — doświadczenie i cele">
            <p className="text-dark-secondary">Następnie określ:</p>
            <ul className="text-dark-secondary space-y-1">
              <li>• Lata doświadczenia</li>
              <li>• Częstotliwość treningów</li>
              <li>• Preferowaną nogę</li>
              <li>• Główne cele (wybierz 1–3), np. rozwój wydolności, balans trening–regeneracja, przygotowanie do sezonu, powrót po kontuzji, zarządzanie obciążeniami</li>
            </ul>
            <ManualImage
              name="registration_7.png"
              alt="Konfiguracja profilu — doświadczenie i cele"
              className="mt-4 rounded-lg border border-dark-tertiary"
            />
          </Card>

          <Card title="7. Ustawienia konta i personalizacja">
            <ul className="text-dark-secondary space-y-1">
              <li>• Edycja danych osobowych i sportowych</li>
              <li>• Ustawienia powiadomień</li>
              <li>• Subskrypcje i preferencje</li>
            </ul>
            <ManualImage
              name="registration_8.png"
              alt="Panel Ustawienia — edycja profilu i preferencje"
              className="mt-4 rounded-lg border border-dark-tertiary"
            />
          </Card>

          <Card title="Podsumowanie">
            <p className="text-dark-secondary">
              Po zakończeniu rejestracji i konfiguracji zyskujesz pełny dostęp do systemu. Interfejs oraz dostępne moduły dopasują się do wybranej roli (zawodnik, trener, rodzic, administrator klubowy).
            </p>
          </Card>

          <div>
            <h2 className="text-2xl font-semibold text-dark-primary mb-3">
              Onboarding według roli
            </h2>
            <p className="text-dark-secondary mb-4">
              Wybierz rolę, aby zobaczyć dedykowane pierwsze kroki.
            </p>
            <RoleTabs />
          </div>
        </div>
      </div>
    </div>
  );
};
