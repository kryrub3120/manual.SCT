# Manual Content Guidelines (Input → Implementation)

Use this format when you send me content. I will map it 1:1 into the manual, sidebar TOC, anchors and images.

## 1) Headings → Sidebar/Anchors
- H1 (#) = Page title (route-level, e.g. “Pierwsze kroki”)
- H2 (##) = Section in left sidebar under the page (anchor)
- H3 (###) = Subsection under H2 (nested anchor)
- For role tabs: use `### Role: player|admin|coach|parent|expert`

Each H2/H3 becomes a hash anchor (e.g. ## Rejestracja → #rejestracja).

## 2) Images
Place files in:
- Preferred: `manual/src/assets/manual/` (bundled, hashed)
- Fallback: `manual/public/images/`

Reference in text with a SCREEN tag:
`[SCREEN: filename.png | alt=Krótki opis | caption=Dodatkowy podpis]`

Examples:
- `[SCREEN: registration_1.png | alt=Ekran logowania | caption=Widok formularza logowania]`
- `[SCREEN: player_profile.png | alt=Profil zawodnika]` (caption optional)

Filenames: use lowercase with underscores. Recommended: `page-section-step_desc.png`
(ale akceptuję również `registration_1.png` itd.).

## 3) Lists i treść
- Zwykłe akapity jako tekst.
- Wypunktowania: `-` lub `*`.

## 4) Role Tabs (po “Pierwszych krokach”)
Użyj sekcji:
```
## Onboarding według roli
### Role: player
- Krok 1
- Krok 2

### Role: admin
- Krok 1
...
```

## 5) Pełny przykład (do wklejenia)
```
# Pierwsze kroki — Rejestracja i konfiguracja konta

## Rejestracja
- Wejdź na app.potencjaldosportu.pl
[SCREEN: registration_1.png | alt=Ekran powitalny | caption=Zaloguj/Zarejestruj]

## Formularz logowania
- Podaj email i hasło
[SCREEN: registration_2.png | alt=Formularz logowania]

## Onboarding według roli
### Role: player
- Uzupełnij profil
- Włącz powiadomienia

### Role: coach
- Dodaj zawodników
- Ustal plan testów
```

## 6) Techniczne
- Anchory generuję automatycznie z nagłówków (polskie znaki normalizowane).
- Obrazy są rozwiązywane przez resolver (BASE_URL-safe); wystarczy sama nazwa pliku z SCREEN tagu.
- Jeśli obraz nie istnieje, pokażę bezpieczny placeholder (nie zepsuje układu).
