import { Search, Menu, X } from 'lucide-react';
import { LAYOUT_STYLES } from '../styles/style-guide';

interface NavbarProps {
  isMobileMenuOpen: boolean;
  onMobileMenuToggle: () => void;
}

export const Navbar = ({ isMobileMenuOpen, onMobileMenuToggle }: NavbarProps) => {
  return (
    <nav className={LAYOUT_STYLES.navbar}>
      <div className={LAYOUT_STYLES.container}>
        <div className="flex items-center justify-between h-full">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-accent">
              Soccer Talent Predictor
            </h1>
            <span className="ml-2 text-sm text-dark-tertiary">Manual</span>
          </div>

          <div className="flex items-center space-x-4">
            {/* Desktop search */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-dark-tertiary" />
              <input
                type="text"
                placeholder="Szukaj w instrukcji..."
                className="input-primary pl-10 w-64"
              />
            </div>

            {/* Mobile menu button */}
            <button
              onClick={onMobileMenuToggle}
              className="md:hidden p-2 rounded-lg text-dark-secondary hover:text-dark-primary hover:bg-dark-tertiary transition-colors duration-200"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
