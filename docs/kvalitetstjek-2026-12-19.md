# Kvalitetstjek – 19. december 2026

Kørt med skill'en `kvalitetstjek` på alle fire sider (320, 390, 768 og 1440 px).

| Tjek | Resultat |
|---|---|
| Én h1 pr. side | ✅ alle sider |
| Landmarks (header, nav, main, footer) | ✅ alle sider |
| Overskrifter i rigtig rækkefølge | ✅ |
| Alt-tekst på billeder | ✅ |
| Knapper/links har tekst eller aria-label | ✅ |
| Vandret scroll på 320–1440 px | ✅ ingen |
| Fejl i konsollen | ✅ ingen |
| Manglende filer | ✅ ingen |
| width/height på billeder | ❌ → rettet: logoer og portræt på forside og Om mig manglede (giver layout-hop) |
| Kontrast: accent (#E2432A) som lille tekst på paper | ❌ 3,74:1 → rettet: nyt token `--color-accent-text` #C23420 (4,98:1) til case-nummer og arbejdssted |
| Kontrast: muted på surface | ⚠️ 4,44:1 → rettet: muted mørknet til #68645D (4,86:1) |
| Store billeder | ⚠️ proces-2.jpg 852 KB → 1800 px bred og komprimeret; thumb-hero 315 → 280 KB |

Ikke testet her: W3C-validatoren (kræver upload eller internet) – køres før aflevering.
