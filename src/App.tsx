import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Wprowadzenie } from './pages/Wprowadzenie';
import { PierwszeKroki } from './pages/PierwszeKroki';
import { RozwojFizyczny } from './pages/RozwojFizyczny';
import { TestyMotoryczne } from './pages/TestyMotoryczne';
import { Zmęczenie } from './pages/Zmeczenie';
import { Kontuzje } from './pages/Kontuzje';
import { Predykcje } from './pages/Predykcje';
import { AnalitykaIRaporty } from './pages/AnalitykaIRaporty';
import { BazaDanych } from './pages/BazaDanych';
import { IntegracjeIWspolpraca } from './pages/IntegracjeIWspolpraca';
import { SubskrypcjeIPlatnosci } from './pages/SubskrypcjeIPlatnosci';
import { FAQ } from './pages/FAQ';
import { BezpieczenstwoIRODO } from './pages/BezpieczenstwoIRODO';
import { WsparcieIKontakt } from './pages/WsparcieIKontakt';
import { AktualizacjeSystemu } from './pages/AktualizacjeSystemu';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <Router>
      <div className="min-h-screen bg-dark-primary">
        <Navbar
          isMobileMenuOpen={isMobileMenuOpen}
          onMobileMenuToggle={handleMobileMenuToggle}
        />
        <div className="flex">
          <Sidebar
            isMobileOpen={isMobileMenuOpen}
            onMobileClose={handleMobileMenuClose}
          />
          <main className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<Wprowadzenie />} />
              <Route path="/pierwsze-kroki" element={<PierwszeKroki />} />
              <Route path="/moduly/rozwoj-fizyczny" element={<RozwojFizyczny />} />
              <Route path="/moduly/testy-motoryczne" element={<TestyMotoryczne />} />
              <Route path="/moduly/zmeczenie" element={<Zmęczenie />} />
              <Route path="/moduly/kontuzje" element={<Kontuzje />} />
              <Route path="/moduly/predykcje" element={<Predykcje />} />
              <Route path="/moduly/analiza-raporty" element={<AnalitykaIRaporty />} />
              <Route path="/moduly/baza-danych" element={<BazaDanych />} />
              <Route path="/moduly/integracje-wspolpraca" element={<IntegracjeIWspolpraca />} />
              <Route path="/subskrypcje-platnosci" element={<SubskrypcjeIPlatnosci />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/bezpieczenstwo-rodo" element={<BezpieczenstwoIRODO />} />
              <Route path="/wsparcie-kontakt" element={<WsparcieIKontakt />} />
              <Route path="/aktualizacje-systemu" element={<AktualizacjeSystemu />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
