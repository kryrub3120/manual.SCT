import { useEffect, useState } from 'react';
import { Card } from './Card';

const tabs = [
  { id: 'player', label: 'Zawodnik' },
  { id: 'admin', label: 'Administrator' },
  { id: 'coach', label: 'Trener/Analityk' },
  { id: 'parent', label: 'Rodzic' },
  { id: 'expert', label: 'Ekspert' },
] as const;

export const RoleTabs = () => {
  type TabId = (typeof tabs)[number]['id'];
  const [active, setActive] = useState<TabId>('player');

  const hashToTab = (hash: string): TabId | null => {
    const h = (hash || '').replace('#', '');
    return (tabs.map(t => t.id) as TabId[]).includes(h as TabId) ? (h as TabId) : null;
  };

  // Init from hash + react to hash changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fromHash = hashToTab(window.location.hash);
    if (fromHash) setActive(fromHash);
    const onHashChange = () => {
      const t = hashToTab(window.location.hash);
      if (t) setActive(t);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Keep URL hash in sync without jumping
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const desired = `#${active}`;
    if (window.location.hash !== desired) {
      window.history.replaceState(null, '', desired);
    }
  }, [active]);

  const baseBtn =
    'px-3 py-2 rounded-lg text-sm transition-colors border border-white/10';
  const activeBtn = 'bg-accent text-white';
  const inactiveBtn = 'text-dark-secondary hover:bg-dark-tertiary';

  return (
    <div className="space-y-4">
      {/* Anchors for sidebar navigation (all point to tabs section) */}
      <div className="h-0 overflow-hidden">
        <div id="player" className="anchor-offset" />
        <div id="admin" className="anchor-offset" />
        <div id="coach" className="anchor-offset" />
        <div id="parent" className="anchor-offset" />
        <div id="expert" className="anchor-offset" />
      </div>
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`${baseBtn} ${active === t.id ? activeBtn : inactiveBtn}`}
            onClick={() => setActive(t.id)}
            type="button"
          >
            {t.label}
          </button>
        ))}
      </div>

      {active === 'player' && (
        <Card title="Onboarding — Zawodnik">
          <ul className="text-dark-secondary space-y-1">
            <li>• Uzupełnij profil (pozycja, wzrost/waga, cele)</li>
            <li>• Włącz powiadomienia i przypomnienia</li>
            <li>• Zacznij raporty zmęczenia i testy motoryczne</li>
            <li>• Sprawdź moduł „Twoje Predykcje”</li>
          </ul>
        </Card>
      )}

      {active === 'admin' && (
        <Card title="Onboarding — Administrator">
          <ul className="text-dark-secondary space-y-1">
            <li>• Dodaj klub i utwórz drużyny</li>
            <li>• Zaproś trenerów, zawodników, rodziców</li>
            <li>• Przypisz role i uprawnienia</li>
            <li>• Skonfiguruj subskrypcję i płatności</li>
          </ul>
        </Card>
      )}

      {active === 'coach' && (
        <Card title="Onboarding — Trener/Analityk">
          <ul className="text-dark-secondary space-y-1">
            <li>• Dodaj zawodników lub zaakceptuj zaproszenia</li>
            <li>• Wprowadź dane bazowe i plan obciążeń</li>
            <li>• Zbieraj testy/ankiety, monitoruj kontuzje</li>
            <li>• Analizuj dane w „Analityka i Raporty”</li>
          </ul>
        </Card>
      )}

      {active === 'parent' && (
        <Card title="Onboarding — Rodzic">
          <ul className="text-dark-secondary space-y-1">
            <li>• Połącz konto dziecka (kod/zaproszenie)</li>
            <li>• Ustaw zgody i powiadomienia</li>
            <li>• Podgląd postępów i obciążeń</li>
            <li>• Skonfiguruj preferencje i subskrypcję</li>
          </ul>
        </Card>
      )}

      {active === 'expert' && (
        <Card title="Onboarding — Ekspert">
          <ul className="text-dark-secondary space-y-1">
            <li>• Skonfiguruj dostęp do modułów eksperckich</li>
            <li>• Importuj dane historyczne (CSV/integ.)</li>
            <li>• Ustal protokoły pomiarowe/testowe</li>
            <li>• Uruchom konsultacje i raporty eksperckie</li>
          </ul>
        </Card>
      )}
    </div>
  );
};
