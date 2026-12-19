---
name: kvalitetstjek
description: Test en ændring i Bendixen-portfolioen før commit - HTML-struktur, tilgængelighed (WCAG), responsivitet, billeder og JavaScript-fejl. Brug efter hver ændring i HTML, CSS eller JS og før aflevering.
---

# Kvalitetstjek

Kør dette efter hver ændring, før der committes. Rapportér resultatet som en kort liste: ✅ bestået, ⚠️ advarsel, ❌ fejl.

## 1. HTML
- Én `h1` pr. side, overskrifter i rigtig rækkefølge (h1 → h2 → h3).
- Landmarks: `header`, `nav`, `main`, `footer`.
- Alle `img` har `alt` (tom `alt=""` kun for pynt) og `width`/`height`.
- Ingen døde links eller manglende filer (tjek `src` og `href`).
- Valider med W3C-validatoren (validator.w3.org) før aflevering.

## 2. Tilgængelighed (WCAG 2.1 AA)
- Kontrast mindst 4.5:1 for brødtekst og 3:1 for stor tekst og UI.
- Alt kan bruges med tastatur, og fokus er synligt (`:focus-visible`).
- Knapper og links har forståelig tekst eller `aria-label`.
- Animationer og autoplay-video stopper ved `prefers-reduced-motion: reduce`.

## 3. Responsivitet
- Test på 390px (mobil), 768px (tablet) og 1440px (desktop).
- Ingen vandret scroll på 320–390px.
- Tekst kan læses, og billeder bevarer deres format (intet vigtigt beskæres).

## 4. Billeder og video
- Billeder er komprimerede (JPG til fotos, under ca. 300 KB hvor muligt).
- Videoer er MP4 (H.264), uden lyd når de autoplayer, og har et poster-billede.
- `loading="lazy"` på billeder under folden.

## 5. JavaScript
- Ingen fejl i browserens konsol.
- Funktioner kører kun, hvis deres elementer findes på siden (fx `if (gallery) { … }`).

## 6. Til sidst
- Opsummér, hvad der er testet, og hvad der ikke kunne testes.
- Er alt ✅, foreslå en commit-besked på dansk (fx `Cases: skriv tekster til motion-casen`).
