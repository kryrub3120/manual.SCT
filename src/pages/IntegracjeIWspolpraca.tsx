import { Card } from '../components/Card';
import { ManualImage } from '../components/ManualImage';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const IntegracjeIWspolpraca = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 id="przeglad" className="text-3xl font-bold text-dark-primary mb-4">
            Integracje i Współpraca
          </h1>
          <p className="text-lg text-dark-secondary">
            Bezpieczne łączenie SCT z innymi systemami, współdzielenie danych oraz praca zespołowa.
          </p>
          <div className="mt-4">
            <ManualImage
              name="integration_cooperation_1.png"
              alt="Przegląd modułu Integracje i Współpraca"
              className="w-full rounded-lg border border-dark-border"
            />
          </div>
        </div>

        <div className="bg-dark-tertiary rounded-lg p-4 mb-6">
          <div className="text-sm text-dark-secondary mb-2 font-semibold">Spis treści</div>
          <ul className="list-disc pl-5 text-sm text-dark-secondary space-y-1">
            <li><a href="#api-sdk" className="text-accent hover:underline">1. API & SDK</a></li>
            <li><a href="#wspoldzielenie" className="text-accent hover:underline">1.2 Współdzielenie danych</a></li>
            <li>
              <a href="#webhooki" className="text-accent hover:underline">1.3 Integracje zewnętrzne (Webhooki)</a>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li><a href="#lista-webhookow" className="text-accent hover:underline">1.3.1 Lista webhooków</a></li>
                <li><a href="#tworzenie-webhooka" className="text-accent hover:underline">1.3.2 Tworzenie webhooka</a></li>
                <li><a href="#zarzadzanie-webhookiem" className="text-accent hover:underline">1.3.3 Zarządzanie webhookiem</a></li>
              </ul>
            </li>
            <li>
              <a href="#wspolpraca" className="text-accent hover:underline">1.4 Współpraca w zespole</a>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li><a href="#zadania" className="text-accent hover:underline">1.4.1 Zadania</a></li>
                <li><a href="#notatki" className="text-accent hover:underline">1.4.2 Notatki</a></li>
              </ul>
            </li>
            <li><a href="#podsumowanie" className="text-accent hover:underline">📌 Podsumowanie</a></li>
          </ul>
        </div>

        <div className="space-y-6">
          <div id="api-sdk" />
          <Card title="API & SDK — Klucze API">
            <ul className="list-disc pl-5 text-dark-secondary space-y-2">
              <li>Generowanie kluczy API per użytkownik (aktywacja, ukrywanie, usuwanie).</li>
              <li>Śledzenie użycia i bezpieczeństwo na poziomie konta.</li>
            </ul>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <ManualImage
                name="integration_cooperation_2.png"
                alt="Lista kluczy API użytkownika"
                className="w-full rounded-lg border border-dark-border"
              />
              <ManualImage
                name="integration_cooperation_3.png"
                alt="Tworzenie nowego klucza API"
                className="w-full rounded-lg border border-dark-border"
              />
              <ManualImage
                name="integration_cooperation_18.png"
                alt="Lista aktywnych kluczy API"
                className="w-full rounded-lg border border-dark-border"
              />
              <ManualImage
                name="integration_cooperation_19.png"
                alt="Formularz generowania klucza API"
                className="w-full rounded-lg border border-dark-border"
              />
            </div>
          </Card>

          <Card title="API & SDK — Przykłady użycia SDK">
            <p className="text-dark-secondary mb-3">
              SDK dostępne dla JavaScript/TypeScript oraz Pythona (np. pobieranie zawodników, dodawanie pomiarów, odczyt predykcji).
            </p>
            <ManualImage
              name="integration_cooperation_10.png"
              alt="Przykłady kodu SDK dla JS i Python"
              className="w-full rounded-lg border border-dark-border"
            />
          </Card>

          <div id="wspoldzielenie" />
          <Card title="Współdzielenie danych">
            <ul className="list-disc pl-5 text-dark-secondary space-y-2">
              <li>Udostępnianie danych per e-mail odbiorcy z zakresem i datą ważności.</li>
              <li>Typy: testy i pomiary, predykcje/raporty, historia kontuzji, plany.</li>
              <li>Uprawnienia: Odczyt, Analiza, Komentarz, Eksport.</li>
            </ul>
            <ol className="list-decimal pl-5 text-dark-secondary space-y-1 mt-3">
              <li>Kliknij „+ Udostępnij dane”.</li>
              <li>Podaj e-mail, wybierz zakres i czas ważności.</li>
              <li>Zapisz — wyślij zaproszenie.</li>
            </ol>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <ManualImage
                name="integration_cooperation_4.png"
                alt="Lista aktywnych udostępnień"
                className="w-full rounded-lg border border-dark-border"
              />
              <ManualImage
                name="integration_cooperation_5.png"
                alt="Formularz udostępnienia — e-mail odbiorcy"
                className="w-full rounded-lg border border-dark-border"
              />
              <ManualImage
                name="integration_cooperation_6.png"
                alt="Wybór uprawnień przy udostępnianiu"
                className="w-full rounded-lg border border-dark-border"
              />
              <ManualImage
                name="integration_cooperation_7.png"
                alt="Brak aktywnych udostępnień"
                className="w-full rounded-lg border border-dark-border"
              />
            </div>
          </Card>

          <div id="webhooki" />
          <Card title="Integracje zewnętrzne (Webhooki)">
            <div className="space-y-3 text-dark-secondary">
              <p>
                Webhook to automatyczne powiadomienie do wskazanego systemu po zajściu zdarzenia (np. nowy pomiar).
              </p>
              <div>
                <span className="font-semibold text-dark-primary">Obsługiwane zdarzenia:</span>
                <ul className="list-disc pl-5">
                  <li>new_measurement, measurement_updated, measurement_deleted</li>
                  <li>prediction_ready, prediction_updated, analysis_complete</li>
                </ul>
              </div>
              <div>
                <span className="font-semibold text-dark-primary">Bezpieczeństwo:</span>
                <ul className="list-disc pl-5">
                  <li>Unikalny sekret per webhook, nagłówek X-SCT-Signature (HMAC-SHA256).</li>
                </ul>
              </div>
              <div>
                <span className="font-semibold text-dark-primary">Proces:</span>
                <ol className="list-decimal pl-5">
                  <li>Dodaj webhook → URL odbiorcy.</li>
                  <li>Wybierz zdarzenie.</li>
                  <li>Wygeneruj sekret i zapisz.</li>
                </ol>
              </div>
              <div className="bg-dark-tertiary rounded-lg p-4 overflow-auto">
                <pre className="text-xs text-dark-secondary whitespace-pre-wrap">{`{
  "event": "new_measurement",
  "timestamp": "2024-09-18T21:00:00Z",
  "player_id": "player-123",
  "data": { "measurement_type": "height", "value": 175, "unit": "cm", "measurement_date": "2024-09-18" },
  "signature": "sha256=..."
}`}</pre>
              </div>
            </div>

            <h4 id="lista-webhookow" className="text-sm font-semibold text-dark-primary mt-4">1.3.1 Lista webhooków</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
              <ManualImage
                name="integration_cooperation_8.png"
                alt="Lista webhooków"
                className="w-full rounded-lg border border-dark-border"
              />
              <ManualImage
                name="integration_cooperation_9.png"
                alt="Błąd integracji webhooka"
                className="w-full rounded-lg border border-dark-border"
              />
            </div>

            <h4 id="tworzenie-webhooka" className="text-sm font-semibold text-dark-primary mt-4">1.3.2 Tworzenie webhooka</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
              <ManualImage
                name="integration_cooperation_11.png"
                alt="Dodawanie webhooka — URL i zdarzenie"
                className="w-full rounded-lg border border-dark-border"
              />
              <ManualImage
                name="integration_cooperation_12.png"
                alt="Pełny formularz dodawania webhooka"
                className="w-full rounded-lg border border-dark-border"
              />
            </div>

            <h4 id="zarzadzanie-webhookiem" className="text-sm font-semibold text-dark-primary mt-4">1.3.3 Zarządzanie webhookiem</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
              <ManualImage
                name="integration_cooperation_13.png"
                alt="Lista aktywnych webhooków"
                className="w-full rounded-lg border border-dark-border"
              />
              <ManualImage
                name="integration_cooperation_14.png"
                alt="Potwierdzenie usunięcia webhooka"
                className="w-full rounded-lg border border-dark-border"
              />
            </div>
          </Card>

          <div id="wspolpraca" />
          <Card title="Współpraca w zespole (Notatki i Zadania)">
            <ul className="list-disc pl-5 text-dark-secondary space-y-2">
              <li>Notatki: komentarze, obserwacje, plany.</li>
              <li>Zadania: przypisanie do osoby, termin, priorytet (niski/średni/wysoki).</li>
              <li>Funkcje: przypisywanie, śledzenie postępów, historia.</li>
            </ul>
            <h4 id="zadania" className="text-sm font-semibold text-dark-primary mt-4">1.4.1 Zadania</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
              <ManualImage
                name="integration_cooperation_15.png"
                alt="Lista notatek i zadań"
                className="w-full rounded-lg border border-dark-border"
              />
              <ManualImage
                name="integration_cooperation_16.png"
                alt="Przypisanie zadania do użytkownika"
                className="w-full rounded-lg border border-dark-border"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
              <ManualImage
                name="integration_cooperation_17.png"
                alt="Dodawanie zadania — formularz"
                className="w-full rounded-lg border border-dark-border"
              />
            </div>

            <h4 id="notatki" className="text-sm font-semibold text-dark-primary mt-4">1.4.2 Notatki</h4>
          </Card>
          <Card title="📌 Podsumowanie schematu">
            <ul className="list-disc pl-5 text-dark-secondary space-y-1">
              <li>API & SDK → <code className="text-xs">integration_cooperation_2.png … integration_cooperation_10.png</code></li>
              <li>Współdzielenie danych → <code className="text-xs">integration_cooperation_4.png … integration_cooperation_7.png</code></li>
              <li>Webhooki → <code className="text-xs">integration_cooperation_8.png … integration_cooperation_14.png</code></li>
              <li>Współpraca w zespole → <code className="text-xs">integration_cooperation_15.png … integration_cooperation_17.png</code></li>
            </ul>
            <div id="podsumowanie" />
          </Card>
        </div>
      </div>
    </div>
  );
};
