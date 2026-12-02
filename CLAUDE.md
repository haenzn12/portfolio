# Regeln für Claude in diesem Repository

Portfolio-Website von Hannah Zobel (Product Designerin). Hannah ist Designerin, keine Entwicklerin: Erkläre Technisches kurz und verständlich, **immer auf Deutsch**.

## Arbeitsablauf (immer so)
1. **Nie direkt auf `main` arbeiten.** Für jedes Thema einen Branch anlegen (z. B. `design-startseite`, `case-study-musterdepot`), oder auf dem Branch weiterarbeiten, den Hannah nennt.
2. **Nach jedem abgeschlossenen Arbeitsschritt committen und pushen**, ohne nachzufragen. Kleine, sinnvolle Commits mit deutscher Commit-Message.
3. Für jeden Branch einen **Pull Request gegen `main`** öffnen (falls noch keiner existiert). **Nie selbst mergen.** Mergen entscheidet Hannah.
4. Nach jedem Push kurz zusammenfassen: was geändert wurde und wo Hannah es sieht (Vercel-Vorschau des Branches / PR-Link).
5. Vor dem Push `npm run build` ausführen. Nur pushen, wenn der Build durchläuft, sonst erst den Fehler beheben oder ihn Hannah erklären.

**Wichtig:** Alles, was auf `main` liegt, ist über Vercel öffentlich erreichbar. Branch-Vorschauen sind geschützt.

## Projekt
- **Astro** (TypeScript), statische Seite, Hosting auf Vercel (Hobby). Kein UI-Framework, kein Tailwind, Plain CSS mit Design-Tokens.
- Case Studies als Content Collection, Lebenslauf aus **einer** Datenquelle (`src/data/cv.ts`) für Webseite und später PDF.
- Design-Entwürfe liegen in `design/` (`startseite-c.html` ist die Referenz für den Look).

## Design-Richtung: „Bold 90s Studio“
- Off-White `#FBF7F2`, Tannengrün `#1F2A1C` (Text/Linien), Altrosa `#E9C2D0`, Limette-Oliv `#DCD98C`.
- Schriften: Bowlby One (kurze Headlines), Archivo (Fließtext, Navigation, Buttons), IBM Plex Mono (Labels, Meta, kurze Zeilen). **Selbst gehostet, keine Google-Fonts-Links.**
- Schwarze Konturen (1,5 px), harte Schatten und Hover-Effekte auf Karten und Buttons, Papierkörnung, Anmerkungs-Labels in Case-Study-Visuals, Laufband.
- Navigation: 5 gleich breite Felder, komplett rosa: Arbeiten, KI, Über mich, Lebenslauf, Kontakt. Kein Name im Header.
- Hero: Porträtfoto mit Rasterpunkten und Körnung, darunter die drei Zeilen. Das Badge „Offen für neue Rollen“ ist statisch.
- **Keine** magentafarbenen Sterne. Nur ein dauerhaft bewegtes Element (Laufband).
- **Startseite darf laut sein, Case Studies ruhig und gut lesbar.** Lange Texte nie in Mono oder Bowlby.

## Qualität
- Barrierefreiheit: semantisches HTML, Skip-Link, Fokuszustände, ausreichende Kontraste, `prefers-reduced-motion` respektieren.
- Responsiv (Mobil zuerst prüfen).
- Keine Analytics, keine externen Tracker oder CDNs (DSGVO).

## Inhalte und Datenschutz
- **Keine Fakten, Zahlen oder Zitate erfinden.** Fehlende Inhalte als deutlich markierte Platzhalter.
- Keine Adresse, keine Telefonnummer, keine Ausweis-, Steuer- oder Kontonummern ins Repo.
- Inhalte von Arbeitgebern (Screens, Zahlen) nur nach Hannahs Freigabe, wegen möglicher NDAs.
- Texte von Hannah nicht umschreiben oder kürzen, ohne dass sie darum bittet.
