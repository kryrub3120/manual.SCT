import { useEffect } from 'react';
import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';
import { ManualImage } from '../components/ManualImage';

export const RozwojFizyczny = () => {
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
            Rozwój fizyczny — Instrukcja dla zawodnika
          </h1>
          <p className="text-lg text-dark-secondary">
            Monitoruj wzrost, masę ciała, skład ciała, dojrzałość biologiczną i prognozy wzrostu.
          </p>
        </div>

        <div className="space-y-6">
          {/* Przegląd */}
          <div id="przeglad" className="anchor-offset" />
          <Card title="Przegląd">
            <ul className="text-dark-secondary space-y-1 mb-4">
              <li>• Śledzisz wzrost, masę ciała oraz wskaźnik BMI</li>
              <li>• Dane prezentowane na kartach i wykresach</li>
              <li>• Historia pozwala śledzić zmiany w czasie</li>
            </ul>
            <ManualImage
              name="motor_player1.png"
              alt="Ekran przeglądu rozwoju fizycznego"
              className="rounded-lg border border-dark-tertiary"
              caption="Przegląd wzrostu, masy ciała i BMI"
            />
          </Card>

          {/* Pomiary */}
          <div id="pomiary" className="anchor-offset" />
          <Card title="Pomiary">
            <ul className="text-dark-secondary space-y-1 mb-4">
              <li>• Dodawaj i przeglądaj pomiary wzrostu i masy</li>
              <li>• Historia w tabeli i na wykresie</li>
              <li>• Użyj przycisku „Dodaj pomiar”</li>
            </ul>
            <ManualImage
              name="motor_player2.png"
              alt="Widok zakładki Pomiary"
              className="rounded-lg border border-dark-tertiary"
              caption="Historia pomiarów wzrostu i masy"
            />
          </Card>

          {/* Dodawanie pomiaru */}
          <div id="dodawanie-pomiaru" className="anchor-offset" />
          <Card title="Dodawanie pomiaru">
            <ol className="list-decimal list-inside text-dark-secondary space-y-1 mb-4">
              <li>Kliknij „Dodaj pomiar”.</li>
              <li>Wybierz typ: Wysokość, Masa lub Oba.</li>
              <li>Wpisz wartości w polach.</li>
              <li>(Opcjonalnie) Dodaj notatkę (warunki, czas).</li>
              <li>Kliknij „Dodaj”, aby zapisać.</li>
            </ol>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ManualImage
                name="motor_player4.png"
                alt="Formularz dodawania pomiaru"
                className="rounded-lg border border-dark-tertiary"
                caption="Dodawanie nowego pomiaru wzrostu i masy"
              />
              <ManualImage
                name="motor_player5.png"
                alt="Widok listy pomiarów po dodaniu nowego wpisu"
                className="rounded-lg border border-dark-tertiary"
              />
            </div>
          </Card>

          {/* Skład ciała */}
          <div id="sklad-ciala" className="anchor-offset" />
          <Card title="Skład ciała">
            <p className="text-dark-secondary mb-4">
              Monitoruj tkankę tłuszczową, masę mięśniową, kostną oraz zawartość wody. Dodawaj pomiary np. metodą DEXA, BIA lub fałdomierzem.
            </p>
            <ManualImage
              name="motor_player6.png"
              alt="Widok zakładki Skład ciała"
              className="rounded-lg border border-dark-tertiary"
              caption="Opcje monitorowania składu ciała"
            />
          </Card>

          {/* Dodawanie pomiaru składu ciała */}
          <div id="dodawanie-pomiaru-skladu-ciala" className="anchor-offset" />
          <Card title="Dodawanie pomiaru składu ciała">
            <ol className="list-decimal list-inside text-dark-secondary space-y-1 mb-4">
              <li>Kliknij „Dodaj pomiary składu ciała”.</li>
              <li>Wybierz metodę pomiaru.</li>
              <li>Uzupełnij wartości: BF%, masa mięśniowa, masa kostna, woda.</li>
              <li>(Opcjonalnie) Dodaj notatkę.</li>
              <li>Zapisz klikając „Dodaj”.</li>
            </ol>
            <ManualImage
              name="motor_player7.png"
              alt="Formularz dodawania pomiaru składu ciała"
              className="rounded-lg border border-dark-tertiary"
            />
          </Card>

          {/* Dojrzałość */}
          <div id="dojrzalosc" className="anchor-offset" />
          <Card title="Dojrzałość">
            <ul className="text-dark-secondary space-y-1 mb-4">
              <li>• Ocena dojrzałości biologicznej (np. Tanner, MO, APHV)</li>
              <li>• Historia ocen przechowuje wszystkie wpisy</li>
            </ul>
            <ManualImage
              name="motor_player8.png"
              alt="Widok zakładki Dojrzałość bez danych"
              className="rounded-lg border border-dark-tertiary"
            />
          </Card>

          {/* Dodawanie oceny */}
          <div id="dodawanie-oceny" className="anchor-offset" />
          <Card title="Dodawanie oceny">
            <ol className="list-decimal list-inside text-dark-secondary space-y-1 mb-4">
              <li>Kliknij „Dodaj ocenę”.</li>
              <li>Wybierz metodę oceny.</li>
              <li>Uzupełnij dane zgodnie z formularzem.</li>
              <li>Zapisz klikając „Dodaj”.</li>
            </ol>
            <ManualImage
              name="motor_player9.png"
              alt="Widok zakładki Dojrzałość z danymi"
              className="rounded-lg border border-dark-tertiary"
            />
          </Card>

          {/* Prognozy */}
          <div id="prognozy" className="anchor-offset" />
          <Card title="Prognozy">
            <ul className="text-dark-secondary space-y-1 mb-4">
              <li>• Oszacowanie docelowej wysokości wzrostu</li>
              <li>• Wprowadź aktualny wzrost i wybierz metodę (np. Bayley–Pinneau)</li>
              <li>• Wynik: przewidywana wysokość i potencjał wzrostu</li>
            </ul>
          </Card>

          {/* Dodawanie prognozy */}
          <div id="dodawanie-prognozy" className="anchor-offset" />
          <Card title="Dodawanie prognozy">
            <ol className="list-decimal list-inside text-dark-secondary space-y-1 mb-4">
              <li>Kliknij „Dodaj prognozę”.</li>
              <li>Wprowadź dane (obecny wzrost, przewidywana wysokość, metoda).</li>
              <li>Kliknij „Dodaj prognozę”.</li>
              <li>Wynik pojawi się w historii prognoz.</li>
            </ol>
            <ManualImage
              name="motor_player10.png"
              alt="Widok zakładki Prognozy"
              className="rounded-lg border border-dark-tertiary"
            />
          </Card>

          {/* Rekomendacje */}
          <div id="rekomendacje" className="anchor-offset" />
          <Card title="Rekomendacje">
            <ul className="text-dark-secondary space-y-1 mb-4">
              <li>• Spersonalizowane wskazówki dla rozwoju fizycznego</li>
              <li>• Generowane na podstawie pomiarów i prognoz</li>
              <li>• Sugestie dot. diety, treningu, konsultacji z ekspertem</li>
            </ul>
            <ManualImage
              name="motor_player11.png"
              alt="Widok zakładki Rekomendacje"
              className="rounded-lg border border-dark-tertiary"
              caption="Umów konsultację z ekspertem, aby otrzymać spersonalizowane wskazówki"
            />
          </Card>
        </div>
      </div>
    </div>
  );
};
