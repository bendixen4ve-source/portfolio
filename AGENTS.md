# AGENTS.md – Bendixen portfolio

Instruktioner til AI-agenten (Codex/Claude), der arbejder i dette projekt. Læs denne fil, før du ændrer noget.

## Projektet
- Personlig portfolio for Marcus Bendixen ("Bendixen"), freelance video editor for creators og brands.
- Eksamensprojekt: 1. semesterprøve, Multimediedesign, Zealand.
- Målgruppe: content creators og marketingfolk hos brands. De kommer ofte ind via et link i en DM, på mobil.
- Sider: Forside (`index.html`), Cases (`cases.html`), Galleri (`galleri.html`), Om mig (`om-mig.html`).
- Sproget på siden er dansk.

## Teknologi
- HTML5, CSS3 og vanilla JavaScript. Ingen frameworks eller biblioteker (ingen Bootstrap, Tailwind, React, jQuery, GSAP).
- Ingen backend.
- Google Fonts: Inter Tight (overskrifter), Inter (brødtekst), Sedgwick Ave Display (kun graffiti-tagget "Bendixen").

## Struktur
- HTML-filer i roden. `css/style.css` er al styling, `js/main.js` er al JavaScript.
- `img/` billeder: `logos/`, `thumbnails/`, `bannere/`, `posters/`, `motion/` (mp4 + poster-jpg).
- `docs/` research, brief, prompts og noter til synopsen.
- `.agents/skills/` projektets skills (se nedenfor).

## Design
- Figma-filen "FRIRUM" (side "Prototype") er designkilden. Lagnavne svarer til klassenavne (fx `article.case`, `work-row/desktop`).
- Design tokens ligger i `:root` i `css/style.css`: farver (paper, surface, ink, muted, line, accent #E2432A), afstande på en 4/8-skala og typeskala. Brug altid tokens, ingen "magic numbers".
- Mobile first: basis-CSS til mobil, `min-width` media queries på 768px og 1024px. 12-kolonners grid på desktop.
- Klassenavne i BEM-stil (`.work-row__title`, `.btn--dark`).
- Stil: lys, rolig og professionel med ét personligt, råt twist (graffiti-tagget). Undgå neon, mørkt spil-look, stickers og tape.

## Indhold
- Avenue Media må ikke nævnes. Det er Marcus' personlige portfolio.
- Ingen opdigtede tal, kunder eller citater. Mangler der indhold, så skriv en tydelig "Pladsholder:"-tekst og spørg.
- Gæt ikke, hvis vigtig information mangler. Spørg.

## Arbejdsgang (skal følges hver gang)
1. **Ændring:** Undersøg den eksisterende kode, før du ændrer noget. Lav så små ændringer som muligt, og følg den eksisterende struktur.
2. **Test:** Kør skill'en `kvalitetstjek`, før en ændring er færdig.
3. **Commit:** Én ændring = ét commit med en kort besked på dansk, der siger hvad og hvorfor (fx `Galleri: tilføj posters-kategori`).
4. **Push:** Push til GitHub, så historikken viser processen.

## Skills
- `figma-til-kode`: når et Figma-frame eller en komponent skal laves eller opdateres i HTML/CSS.
- `kvalitetstjek`: test af tilgængelighed, responsivitet og kode, før der committes.

## Svar fra AI
- Forklar kort, hvad der er ændret og i hvilke filer.
- Gør opmærksom på fejl, risici og ting, der ikke kunne testes.
