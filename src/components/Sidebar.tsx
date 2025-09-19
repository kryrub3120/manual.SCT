import { NavLink, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Rocket,
  Activity,
  TrendingUp,
  AlertTriangle,
  Brain,
  BarChart3,
  Database,
  CreditCard,
  HelpCircle,
  Shield,
  Mail,
  Zap,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { Plug } from 'lucide-react';
import { LAYOUT_STYLES, NAVIGATION_STYLES, createNavLinkClass } from '../styles/style-guide';

interface SidebarItem {
  path: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const sidebarItems: SidebarItem[] = [
  { path: '/', label: 'Wprowadzenie', icon: BookOpen },
  { path: '/pierwsze-kroki', label: 'Pierwsze kroki', icon: Rocket },
  { path: '/moduly/rozwoj-fizyczny', label: 'Rozwój fizyczny (Growth)', icon: Activity },
  { path: '/moduly/testy-motoryczne', label: 'Testy Motoryczne (Motor)', icon: TrendingUp },
  { path: '/moduly/zmeczenie', label: 'Zmęczenie (Fatigue)', icon: AlertTriangle },
  { path: '/moduly/kontuzje', label: 'Kontuzje (Injuries)', icon: AlertTriangle },
  { path: '/moduly/predykcje', label: 'Predykcje (AI)', icon: Brain },
  { path: '/moduly/analiza-raporty', label: 'Analityka i Raporty', icon: BarChart3 },
  { path: '/moduly/baza-danych', label: 'Baza Danych', icon: Database },
  { path: '/moduly/integracje-wspolpraca', label: 'Integracje i Współpraca', icon: Plug },
  { path: '/subskrypcje-platnosci', label: 'Subskrypcje i Płatności', icon: CreditCard },
  { path: '/faq', label: 'FAQ', icon: HelpCircle },
  { path: '/bezpieczenstwo-rodo', label: 'Bezpieczeństwo i RODO', icon: Shield },
  { path: '/wsparcie-kontakt', label: 'Wsparcie i Kontakt', icon: Mail },
  { path: '/aktualizacje-systemu', label: 'Aktualizacje systemu', icon: Zap },
];

interface SidebarProps {
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

import { useState } from 'react';

export const Sidebar = ({ isMobileOpen, onMobileClose }: SidebarProps) => {
  const location = useLocation();
  const [pkOpen, setPkOpen] = useState(location.pathname.startsWith('/pierwsze-kroki'));
  const [gfOpen, setGfOpen] = useState(location.pathname.startsWith('/moduly/rozwoj-fizyczny'));
  const [ivOpen, setIvOpen] = useState(location.pathname.startsWith('/moduly/integracje-wspolpraca'));

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    basePath: string,
    hash: string
  ) => {
    onMobileClose();
    if (location.pathname === basePath) {
      e.preventDefault();
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) el.scrollIntoView();
      window.history.replaceState(null, '', `${basePath}${hash}`);
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-dark-tertiary">
        <h2 className="text-lg font-semibold text-dark-primary">
          Instrukcja
        </h2>
        <p className="text-sm text-dark-tertiary mt-1">
          Soccer Talent Predictor
        </p>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {sidebarItems.map((item) => {
          const Icon = item.icon;

          if (item.path === '/moduly/rozwoj-fizyczny') {
            const isActiveTop = location.pathname === item.path;
            return (
              <div key={item.path} className="space-y-1">
                <div className="flex items-center justify-between">
                  <NavLink
                    to={item.path}
                    onClick={() => {
                      onMobileClose();
                      setGfOpen(true);
                    }}
                    className={() => createNavLinkClass(isActiveTop)}
                  >
                    <Icon className={NAVIGATION_STYLES.linkIcon} />
                    {item.label}
                  </NavLink>
                  <button
                    type="button"
                    aria-label="Toggle Rozwój fizyczny"
                    className="p-2 text-dark-secondary hover:text-dark-primary"
                    onClick={() => setGfOpen((v) => !v)}
                  >
                    {gfOpen ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {gfOpen && (
                  <div className="ml-8 space-y-1">
                    <NavLink
                      to="/moduly/rozwoj-fizyczny#przeglad"
                      onClick={(e) => handleAnchorClick(e, '/moduly/rozwoj-fizyczny', '#przeglad')}
                      className={() =>
                        createNavLinkClass(location.hash === '#przeglad')
                      }
                    >
                      • Przegląd
                    </NavLink>
                    <NavLink
                      to="/moduly/rozwoj-fizyczny#pomiary"
                      onClick={(e) => handleAnchorClick(e, '/moduly/rozwoj-fizyczny', '#pomiary')}
                      className={() =>
                        createNavLinkClass(location.hash === '#pomiary')
                      }
                    >
                      • Pomiary
                    </NavLink>
                    <NavLink
                      to="/moduly/rozwoj-fizyczny#dodawanie-pomiaru"
                      onClick={(e) => handleAnchorClick(e, '/moduly/rozwoj-fizyczny', '#dodawanie-pomiaru')}
                      className={() =>
                        createNavLinkClass(location.hash === '#dodawanie-pomiaru')
                      }
                    >
                      ◦ Dodawanie pomiaru
                    </NavLink>
                    <NavLink
                      to="/moduly/rozwoj-fizyczny#sklad-ciala"
                      onClick={(e) => handleAnchorClick(e, '/moduly/rozwoj-fizyczny', '#sklad-ciala')}
                      className={() =>
                        createNavLinkClass(location.hash === '#sklad-ciala')
                      }
                    >
                      • Skład ciała
                    </NavLink>
                    <NavLink
                      to="/moduly/rozwoj-fizyczny#dodawanie-pomiaru-skladu-ciala"
                      onClick={(e) => handleAnchorClick(e, '/moduly/rozwoj-fizyczny', '#dodawanie-pomiaru-skladu-ciala')}
                      className={() =>
                        createNavLinkClass(location.hash === '#dodawanie-pomiaru-skladu-ciala')
                      }
                    >
                      ◦ Dodawanie pomiaru składu ciała
                    </NavLink>
                    <NavLink
                      to="/moduly/rozwoj-fizyczny#dojrzalosc"
                      onClick={(e) => handleAnchorClick(e, '/moduly/rozwoj-fizyczny', '#dojrzalosc')}
                      className={() =>
                        createNavLinkClass(location.hash === '#dojrzalosc')
                      }
                    >
                      • Dojrzałość
                    </NavLink>
                    <NavLink
                      to="/moduly/rozwoj-fizyczny#dodawanie-oceny"
                      onClick={(e) => handleAnchorClick(e, '/moduly/rozwoj-fizyczny', '#dodawanie-oceny')}
                      className={() =>
                        createNavLinkClass(location.hash === '#dodawanie-oceny')
                      }
                    >
                      ◦ Dodawanie oceny
                    </NavLink>
                    <NavLink
                      to="/moduly/rozwoj-fizyczny#prognozy"
                      onClick={(e) => handleAnchorClick(e, '/moduly/rozwoj-fizyczny', '#prognozy')}
                      className={() =>
                        createNavLinkClass(location.hash === '#prognozy')
                      }
                    >
                      • Prognozy
                    </NavLink>
                    <NavLink
                      to="/moduly/rozwoj-fizyczny#dodawanie-prognozy"
                      onClick={(e) => handleAnchorClick(e, '/moduly/rozwoj-fizyczny', '#dodawanie-prognozy')}
                      className={() =>
                        createNavLinkClass(location.hash === '#dodawanie-prognozy')
                      }
                    >
                      ◦ Dodawanie prognozy
                    </NavLink>
                    <NavLink
                      to="/moduly/rozwoj-fizyczny#rekomendacje"
                      onClick={(e) => handleAnchorClick(e, '/moduly/rozwoj-fizyczny', '#rekomendacje')}
                      className={() =>
                        createNavLinkClass(location.hash === '#rekomendacje')
                      }
                    >
                      • Rekomendacje
                    </NavLink>
                  </div>
                )}
              </div>
            );
          }
          if (item.path === '/pierwsze-kroki') {
            const isActiveTop = location.pathname === item.path;
            return (
              <div key={item.path} className="space-y-1">
                <div className="flex items-center justify-between">
                  <NavLink
                    to={item.path}
                    onClick={() => {
                      onMobileClose();
                      setPkOpen(true);
                    }}
                    className={() => createNavLinkClass(isActiveTop)}
                  >
                    <Icon className={NAVIGATION_STYLES.linkIcon} />
                    {item.label}
                  </NavLink>
                  <button
                    type="button"
                    aria-label="Toggle Pierwsze kroki"
                    className="p-2 text-dark-secondary hover:text-dark-primary"
                    onClick={() => setPkOpen((v) => !v)}
                  >
                    {pkOpen ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {pkOpen && (
                  <div className="ml-8 space-y-1">
                    <NavLink
                      to="/pierwsze-kroki#rejestracja"
                      onClick={(e) => handleAnchorClick(e, '/pierwsze-kroki', '#rejestracja')}
                      className={() =>
                        createNavLinkClass(location.hash === '#rejestracja')
                      }
                    >
                      • Rejestracja i konfiguracja
                    </NavLink>

                    <div className="ml-4 space-y-1">
                      <div className="px-4 py-2 text-sm text-dark-tertiary">
                        Onboarding według roli
                      </div>
                      <NavLink
                        to="/pierwsze-kroki#player"
                        onClick={(e) => handleAnchorClick(e, '/pierwsze-kroki', '#player')}
                        className={() =>
                          createNavLinkClass(location.hash === '#player')
                        }
                      >
                        ◦ Zawodnik
                      </NavLink>
                      <NavLink
                        to="/pierwsze-kroki#admin"
                        onClick={(e) => handleAnchorClick(e, '/pierwsze-kroki', '#admin')}
                        className={() =>
                          createNavLinkClass(location.hash === '#admin')
                        }
                      >
                        ◦ Administrator
                      </NavLink>
                      <NavLink
                        to="/pierwsze-kroki#coach"
                        onClick={(e) => handleAnchorClick(e, '/pierwsze-kroki', '#coach')}
                        className={() =>
                          createNavLinkClass(location.hash === '#coach')
                        }
                      >
                        ◦ Trener/Analityk
                      </NavLink>
                      <NavLink
                        to="/pierwsze-kroki#parent"
                        onClick={(e) => handleAnchorClick(e, '/pierwsze-kroki', '#parent')}
                        className={() =>
                          createNavLinkClass(location.hash === '#parent')
                        }
                      >
                        ◦ Rodzic
                      </NavLink>
                      <NavLink
                        to="/pierwsze-kroki#expert"
                        onClick={(e) => handleAnchorClick(e, '/pierwsze-kroki', '#expert')}
                        className={() =>
                          createNavLinkClass(location.hash === '#expert')
                        }
                      >
                        ◦ Ekspert
                      </NavLink>
                    </div>
                  </div>
                )}
              </div>
            );
          }

          if (item.path === '/moduly/integracje-wspolpraca') {
            const isActiveTop = location.pathname === item.path;
            return (
              <div key={item.path} className="space-y-1">
                <div className="flex items-center justify-between">
                  <NavLink
                    to={item.path}
                    onClick={() => {
                      onMobileClose();
                      setIvOpen(true);
                    }}
                    className={() => createNavLinkClass(isActiveTop)}
                  >
                    <Icon className={NAVIGATION_STYLES.linkIcon} />
                    {item.label}
                  </NavLink>
                  <button
                    type="button"
                    aria-label="Toggle Integracje i Współpraca"
                    className="p-2 text-dark-secondary hover:text-dark-primary"
                    onClick={() => setIvOpen((v) => !v)}
                  >
                    {ivOpen ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {ivOpen && (
                  <div className="ml-8 space-y-1">
                    <NavLink
                      to="/moduly/integracje-wspolpraca#przeglad"
                      onClick={(e) => handleAnchorClick(e, '/moduly/integracje-wspolpraca', '#przeglad')}
                      className={() => createNavLinkClass(location.hash === '#przeglad')}
                    >
                      • Przegląd
                    </NavLink>
                    <NavLink
                      to="/moduly/integracje-wspolpraca#api-sdk"
                      onClick={(e) => handleAnchorClick(e, '/moduly/integracje-wspolpraca', '#api-sdk')}
                      className={() => createNavLinkClass(location.hash === '#api-sdk')}
                    >
                      • API & SDK
                    </NavLink>
                    <NavLink
                      to="/moduly/integracje-wspolpraca#wspoldzielenie"
                      onClick={(e) => handleAnchorClick(e, '/moduly/integracje-wspolpraca', '#wspoldzielenie')}
                      className={() => createNavLinkClass(location.hash === '#wspoldzielenie')}
                    >
                      • Współdzielenie danych
                    </NavLink>
                    <NavLink
                      to="/moduly/integracje-wspolpraca#webhooki"
                      onClick={(e) => handleAnchorClick(e, '/moduly/integracje-wspolpraca', '#webhooki')}
                      className={() => createNavLinkClass(location.hash === '#webhooki')}
                    >
                      • Webhooki
                    </NavLink>
                    <NavLink
                      to="/moduly/integracje-wspolpraca#lista-webhookow"
                      onClick={(e) => handleAnchorClick(e, '/moduly/integracje-wspolpraca', '#lista-webhookow')}
                      className={() => createNavLinkClass(location.hash === '#lista-webhookow')}
                    >
                      ◦ Lista webhooków
                    </NavLink>
                    <NavLink
                      to="/moduly/integracje-wspolpraca#tworzenie-webhooka"
                      onClick={(e) => handleAnchorClick(e, '/moduly/integracje-wspolpraca', '#tworzenie-webhooka')}
                      className={() => createNavLinkClass(location.hash === '#tworzenie-webhooka')}
                    >
                      ◦ Tworzenie webhooka
                    </NavLink>
                    <NavLink
                      to="/moduly/integracje-wspolpraca#zarzadzanie-webhookiem"
                      onClick={(e) => handleAnchorClick(e, '/moduly/integracje-wspolpraca', '#zarzadzanie-webhookiem')}
                      className={() => createNavLinkClass(location.hash === '#zarzadzanie-webhookiem')}
                    >
                      ◦ Zarządzanie webhookiem
                    </NavLink>
                    <NavLink
                      to="/moduly/integracje-wspolpraca#wspolpraca"
                      onClick={(e) => handleAnchorClick(e, '/moduly/integracje-wspolpraca', '#wspolpraca')}
                      className={() => createNavLinkClass(location.hash === '#wspolpraca')}
                    >
                      • Współpraca w zespole
                    </NavLink>
                    <NavLink
                      to="/moduly/integracje-wspolpraca#zadania"
                      onClick={(e) => handleAnchorClick(e, '/moduly/integracje-wspolpraca', '#zadania')}
                      className={() => createNavLinkClass(location.hash === '#zadania')}
                    >
                      ◦ Zadania
                    </NavLink>
                    <NavLink
                      to="/moduly/integracje-wspolpraca#notatki"
                      onClick={(e) => handleAnchorClick(e, '/moduly/integracje-wspolpraca', '#notatki')}
                      className={() => createNavLinkClass(location.hash === '#notatki')}
                    >
                      ◦ Notatki
                    </NavLink>
                    <NavLink
                      to="/moduly/integracje-wspolpraca#podsumowanie"
                      onClick={(e) => handleAnchorClick(e, '/moduly/integracje-wspolpraca', '#podsumowanie')}
                      className={() => createNavLinkClass(location.hash === '#podsumowanie')}
                    >
                      • Podsumowanie
                    </NavLink>
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onMobileClose}
              className={({ isActive }) => createNavLinkClass(isActive)}
            >
              <Icon className={NAVIGATION_STYLES.linkIcon} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`${LAYOUT_STYLES.sidebar} hidden md:flex md:flex-col sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto self-start`}>
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={onMobileClose}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50" />
        </div>
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-dark-secondary border-r border-dark-tertiary transform transition-transform duration-300 ease-in-out md:hidden ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
};
