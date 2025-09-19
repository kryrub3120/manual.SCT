import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';
import { ManualImage } from '../components/ManualImage';

export const Kontuzje = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Kontuzje — Instrukcja dla zawodnika
          </h1>
          <p className="text-lg text-dark-secondary">
            Moduł do rejestrowania urazów, śledzenia procesu leczenia oraz prowadzenia historii kontuzji.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="Przegląd">
            <ul className="list-disc pl-5 text-dark-secondary space-y-2">
              <li>Każda kontuzja posiada opis: część ciała, stopień urazu, mechanizm, poziom bólu, leczenie.</li>
              <li>Możesz oznaczyć kontuzję jako aktywną, w trakcie leczenia lub wyleczoną.</li>
            </ul>
            <div className="mt-4">
              <ManualImage
                name="injures_player1.png"
                alt="Widok zakładki Kontuzje"
                caption="Lista kontuzji — brak aktywnych urazów"
                className="w-full rounded-lg border border-dark-border"
              />
            </div>
          </Card>

          <Card title="Moje kontuzje">
            <p className="text-dark-secondary mb-3">
              Dostępne są dwie zakładki:
              <span className="ml-1 font-medium text-dark-primary">Aktywne</span> oraz
              <span className="ml-1 font-medium text-dark-primary">Historia</span>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ManualImage
                name="injures_player2.png"
                alt="Widok zakładki Moje kontuzje — aktywne"
                className="w-full rounded-lg border border-dark-border"
              />
              <ManualImage
                name="injures_player3.png"
                alt="Widok zakładki Moje kontuzje — historia"
                className="w-full rounded-lg border border-dark-border"
              />
            </div>
          </Card>

          <Card title="Szczegóły kontuzji">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ul className="list-disc pl-5 text-dark-secondary space-y-2">
                <li>Data kontuzji</li>
                <li>Część ciała</li>
                <li>Stopień urazu</li>
                <li>Mechanizm urazu</li>
                <li>Leczenie i oczekiwana data powrotu</li>
              </ul>
              <ul className="list-disc pl-5 text-dark-secondary space-y-2">
                <li>Akcje: Oznacz jako wyleczone</li>
                <li>Akcje: Edytuj</li>
                <li>Akcje: Usuń</li>
              </ul>
            </div>
            <div className="mt-4">
              <ManualImage
                name="injures_player4.png"
                alt="Widok szczegółów aktywnej kontuzji"
                caption="Zarządzanie szczegółami kontuzji"
                className="w-full rounded-lg border border-dark-border"
              />
            </div>
          </Card>

          <Card title="Zgłaszanie kontuzji">
            <ol className="list-decimal pl-5 text-dark-secondary space-y-2">
              <li>Kliknij przycisk „Zgłoś kontuzję”.</li>
              <li>Uzupełnij formularz:
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Data kontuzji</li>
                  <li>Rodzaj kontuzji</li>
                  <li>Część ciała</li>
                  <li>Stopień kontuzji</li>
                  <li>Poziom bólu (1–10)</li>
                  <li>Opis kontuzji</li>
                  <li>Okoliczności powstania urazu</li>
                </ul>
              </li>
              <li>Kliknij „Zgłoś kontuzję”, aby zapisać.</li>
            </ol>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <ManualImage
                name="injures_player5.png"
                alt="Formularz zgłaszania kontuzji — przykład wypełniony"
                className="w-full rounded-lg border border-dark-border"
              />
              <ManualImage
                name="injures_player6.png"
                alt="Formularz zgłaszania kontuzji — pusty formularz"
                className="w-full rounded-lg border border-dark-border"
              />
            </div>
          </Card>

          <Card title="Historia kontuzji">
            <p className="text-dark-secondary">
              Wszystkie zakończone urazy trafiają do zakładki Historia. Możesz śledzić całą przeszłość urazową i udostępniać dane trenerowi lub ekspertowi.
            </p>
            <div className="mt-4">
              <ManualImage
                name="injures_player7.png"
                alt="Widok historii kontuzji"
                caption="Przykład zakończonej kontuzji — naciągnięcie mięśnia"
                className="w-full rounded-lg border border-dark-border"
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
