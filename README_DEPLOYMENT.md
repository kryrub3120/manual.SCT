# Instrukcja wdrażania Soccer Talent Predictor Manual na Netlify

## Przygotowanie projektu
Projekt jest gotowy do natychmiastowego wdrożenia na Netlify.

## Kroki wdrażania:

1. **Przesyłanie do repozytorium Git:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Soccer Talent Predictor Manual"
   git branch -M main
   git remote add origin [URL_TWOJEGO_REPO]
   git push -u origin main
   ```

2. **Wdrażanie na Netlify:**
   - Przejdź do [netlify.com](https://netlify.com)
   - Zaloguj się lub utwórz konto
   - Kliknij "Add new site" → "Import an existing project"
   - Wybierz "Deploy with GitHub/GitLab/Bitbucket"
   - Wybierz swoje repozytorium
   - Skonfiguruj ustawienia:
     - **Build command:** `npm run build`
     - **Publish directory:** `dist`
   - Kliknij "Deploy site"

3. **Konfiguracja domeny:**
   - W panelu Netlify przejdź do "Domain management"
   - Dodaj custom domain: `manual.potencjaldosportu.pl`
   - Skonfiguruj DNS zgodnie z instrukcjami Netlify

## Funkcjonalności aplikacji:
- ✅ Dark mode design
- ✅ Responsywny layout
- ✅ Nawigacja z aktywnym podświetleniem
- ✅ Wszystkie strony w języku polskim
- ✅ Przygotowane do rozszerzania o screenshoty
- ✅ Optymalizacja dla Netlify (SPA redirects)

## Dostępne strony:
/ - Wprowadzenie
/pierwsze-kroki - Pierwsze kroki
/moduly/rozwoj-fizyczny - Rozwój fizyczny
/moduly/testy-motoryczne - Testy motoryczne
/moduly/zmeczenie - Zmęczenie
/moduly/kontuzje - Kontuzje
/moduly/predykcje - Predykcje AI
/moduly/analiza-raporty - Analityka i raporty
/moduly/baza-danych - Baza danych
/subskrypcje-platnosci - Subskrypcje
/faq - FAQ
/bezpieczenstwo-rodo - Bezpieczeństwo i RODO
/wsparcie-kontakt - Wsparcie i kontakt
/aktualizacje-systemu - Aktualizacje systemu

Aplikacja jest gotowa do użycia! 🚀
