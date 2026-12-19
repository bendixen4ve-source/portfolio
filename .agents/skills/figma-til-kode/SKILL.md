---
name: figma-til-kode
description: Omsæt et Figma-frame eller en Figma-komponent fra filen FRIRUM til HTML og CSS i Bendixen-portfolioen. Brug når der skal bygges eller opdateres en side, sektion eller komponent ud fra Figma. Ikke til rene tekstrettelser eller fejlfinding.
---

# Figma til kode

Mål: koden skal se ud og opføre sig som Figma-designet og samtidig følge projektets regler i `AGENTS.md`.

## Input
- Et link eller node-id til et frame eller en komponent i Figma-filen FRIRUM (side "Prototype").
- Hvilken HTML-fil der skal ændres.

## Trin
1. **Læs designet.** Hent framet via Figma MCP (`get_design_context` / `get_screenshot`). Notér sektioner, komponenter, tekster, afstande og farver.
2. **Find det, der allerede findes.** Søg i `css/style.css` efter eksisterende klasser og tokens. Genbrug dem. Lagnavnet i Figma er klassenavnet i koden (fx lag `case__block` → klasse `.case__block`).
3. **Oversæt værdier til tokens.** Figma-farver og -afstande skal mappes til variablerne i `:root` (fx `#E2432A` → `var(--color-accent)`, 24px → `var(--space-3)`). Opret kun et nyt token, hvis der ikke findes et, og sig det i svaret.
4. **Skriv semantisk HTML.** `header`, `nav`, `main`, `section`, `article`, `footer`. Én `h1` pr. side, rigtige overskriftsniveauer, alt-tekst på billeder, knapper som `<button>` og links som `<a>`.
5. **Skriv CSS mobile first.** Basis til mobil, derefter `@media (min-width: 768px)` og `(min-width: 1024px)` i de fælles breakpoint-blokke nederst i filen. Desktop bruger 12-kolonners grid.
6. **Tilføj effekterne, som Figma ikke kan vise.** Figma er statisk, så de her effekter tilføjes altid i koden (CSS eller vanilla JS i `js/main.js`) – genbrug det, der allerede findes:
   - **Reveal ved scroll:** sektioner og kort glider ind og toner frem (IntersectionObserver, klassen `.reveal` → `.is-visible`).
   - **Hop på ikoner:** værktøjslogoer og ikoner laver et lille hop/løft ved hover (`transform: translateY(-4px)` + let skalering).
   - **Hover på knapper:** pilen `→` i `.btn` glider lidt til højre, og knappen skifter farve.
   - **Hover på billeder:** case- og galleribilleder zoomer en smule ind (`scale(1.03)`) inde i deres ramme.
   - **Fokus:** synlig `:focus-visible`-ramme på alle links og knapper.
   - **Video:** motion graphics afspilles `autoplay muted loop playsinline`.
   - **Reduced motion:** alle animationer slås fra under `@media (prefers-reduced-motion: reduce)`, og autoplay-videoer stoppes.
7. **Test.** Kør skill'en `kvalitetstjek`.

## Output
- Ændrede filer og en kort liste over, hvad der er bygget.
- Afvigelser fra Figma og hvorfor (fx "Inter Tight i stedet for Inter, fordi …").

## Tjekliste
- [ ] Ingen hardcodede farver eller afstande uden token
- [ ] Klassenavne matcher Figma-lagnavne (BEM)
- [ ] Virker på 390px og 1440px uden vandret scroll
- [ ] `kvalitetstjek` er kørt
