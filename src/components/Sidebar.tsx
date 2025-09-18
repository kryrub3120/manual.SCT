import { NavLink } from 'react-router-dom';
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
  Zap
} from 'lucide-react';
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

export const Sidebar = ({ isMobileOpen, onMobileClose }: SidebarProps) => {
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
      <aside className={`${LAYOUT_STYLES.sidebar} hidden md:flex md:flex-col`}>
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
