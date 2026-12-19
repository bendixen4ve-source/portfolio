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
6. **Interaktion.** Hover, fokus og animationer, som Figma beskriver i komponentbeskrivelsen, laves i CSS eller vanilla JS i `js/main.js`. Respektér `prefers-reduced-motion`.
7. **Test.** Kør skill'en `kvalitetstjek`.

## Output
- Ændrede filer og en kort liste over, hvad der er bygget.
- Afvigelser fra Figma og hvorfor (fx "Inter Tight i stedet for Inter, fordi …").

## Tjekliste
- [ ] Ingen hardcodede farver eller afstande uden token
- [ ] Klassenavne matcher Figma-lagnavne (BEM)
- [ ] Virker på 390px og 1440px uden vandret scroll
- [ ] `kvalitetstjek` er kørt
