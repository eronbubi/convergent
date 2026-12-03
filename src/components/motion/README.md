# Webron Motion

Wiederverwendbare Animations-Bausteine für Astro-Projekte. Kein Framework, keine Library:
ein kleines Modul (`motion.ts`, ca. 1 KB komprimiert) und ein paar CSS-Regeln in `src/styles/global.css`
(Abschnitt «Motion-System»).

## Grundregeln

1. **Inhalte sind nie von JavaScript abhängig.** Das Inline-Skript im `<head>` setzt
   `html.js`. Nur dann werden Elemente vor dem Reveal versteckt. Lädt das Modul nicht,
   macht ein Sicherheitsnetz nach 3 Sekunden alles sichtbar (`html.reveal-all`).
2. **`prefers-reduced-motion` wird respektiert.** Bewegung wird nur innerhalb von
   `@media (prefers-reduced-motion: no-preference)` aktiviert. Sonst gilt sofort der Endzustand.
3. **Nur `transform`, `opacity`, `filter`, `clip-path` animieren.** Läuft auf der GPU,
   kein Layout Shift.

## Komponenten

| Komponente | Zweck | Beispiel |
| --- | --- | --- |
| `MotionRuntime.astro` | Einmal im Layout einbinden | `<MotionRuntime />` |
| `Reveal.astro` | Scroll-Reveal (up, down, left, right, scale, blur, fade, clip) | `<Reveal effect="blur" index={i}>…</Reveal>` |
| `SplitWords.astro` | Überschrift Wort für Wort einblenden (reines CSS) | `<SplitWords text="Hallo Welt" highlight={["Welt"]} />` |
| `CountUp.astro` | Zahl hochzählen, wenn sichtbar | `<CountUp to={98} suffix="%" />` |
| `SpotlightCard.astro` | Karte mit Lichtkegel, der der Maus folgt | `<SpotlightCard class="p-8">…</SpotlightCard>` |
| `AuroraBackground.astro` | Animierter Hero-Hintergrund | `<AuroraBackground />` |
| `ScrollProgress.astro` | Lesefortschritt oben (reines CSS) | `<ScrollProgress />` |
| `data-magnetic` | Button folgt leicht der Maus | `<a data-magnetic="0.25">…</a>` |

> Die Webron-Seite selbst nutzt bewusst nur `Reveal`, `SplitWords` und `CountUp`. `SpotlightCard`, `AuroraBackground` und
> `ScrollProgress` sind für Kundenprojekte gedacht, bei denen ein auffälligerer Look gewünscht ist.

## In einem Kundenprojekt verwenden

1. Ordner `src/components/motion/` kopieren.
2. Abschnitt «Motion-System» aus `global.css` übernehmen (inkl. `@property --spot-size`).
3. Im `<head>` des Layouts:
   ```html
   <script is:inline>
     document.documentElement.classList.add('js');
     setTimeout(() => { if (!window.__webronMotion) document.documentElement.classList.add('reveal-all'); }, 3000);
   </script>
   ```
4. `<MotionRuntime />` am Ende von `<body>` einfügen.

Neu eingefügtes HTML (z. B. nach einem `fetch`) mit `initMotion(container)` aktivieren.
