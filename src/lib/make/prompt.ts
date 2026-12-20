/*
 * The prompt builder for people without Claude Code or the Claudemotion plugin.
 * It turns the plugin's method (its questions, its quality bar, its styles, new and edit mode)
 * into one prompt for the chosen AI, with a tested starter file that already plays and exports MP4.
 */
import { STARTER_EDIT, STARTER_NEW } from "./starters";

export type MakeMode = "new" | "edit";
export type StyleId =
  | "auto"
  | "standard"
  | "liquidglass"
  | "drawn"
  | "paper"
  | "glass"
  | "funny"
  | "pixel"
  | "terminal"
  | "neon"
  | "blueprint"
  | "ascii"
  | "science";
export type AiId = "claude" | "gpt" | "kimi" | "quasar" | "mistral" | "glm" | "deepseek" | "muse" | "qwen";

export type StyleDef = { id: StyleId; name: string; blurb: string; swatch: string[]; rules: string };

export const STYLES: StyleDef[] = [
  {
    id: "auto",
    name: "Auto-Style",
    blurb: "The AI picks the looks and when they change",
    swatch: ["#c6613f", "#6a8fb1", "#74824f"],
    rules: `AUTO-STYLE: you decide the looks. Do not ask me which style.
- Write the story as beats of meaning (what does the viewer believe before and after each part?) and give every part the material that makes its point true: a rough idea = colored pencil; a claim or a story = cut paper; something typed or run = terminal; how it is built = blueprint; how it works inside = glowing science diagrams; a polished result, a name, an interface = liquid glass; a joke = loud and bouncy; play or nostalgia = pixel art; one word at night on a drop = neon.
- One look is a valid answer, four is the practical limit for a minute. A change of look is the strongest cut there is: put it on the beat drop, on a break, or where the meaning turns. At least 2 s between changes.
- Neighbours differ in tone or energy; the wildest look comes once, at the turning point; the video ends in its calmest or most precious look.
- Keep one thread through every look: the same object in the same place on both sides of a change, one accent color, one typeface for the main line. Without a thread it is a demo reel of filters.
- Carry each change with a transition that keeps the thread: a lens that opens onto the next look, a shape that floods into the next background, a zoom through a detail, a whip. Never the same transition twice in a row.
- At the end of your answer, list the looks with their start times and one reason each.`,
  },
  {
    id: "standard",
    name: "Standard",
    blurb: "Clean product-UI motion, one accent",
    swatch: ["#ecebe7", "#111111", "#2e6bff"],
    rules: `STANDARD: Dribbble-level UI motion. Warm light-gray canvas with a faint dot grid, white components with soft real shadows, near-black ink, at most one accent color. A clean grotesk (Geist or Inter from Google Fonts). Springs with at most a tiny overshoot; content swaps with a short 5 px blur.
Banned: bouncy easing, particle bursts, glows, gradients on interface chrome, mismatched icon strokes, anything template-like.`,
  },
  {
    id: "liquidglass",
    name: "Liquid Glass",
    blurb: "Real refracting glass over colored silk",
    swatch: ["#4f7bff", "#ff5fa2", "#ffc46b"],
    rules: `LIQUID GLASS: glass as a material, built from scratch. Few, large, thick pieces of glass that bend what lies behind them at their rim (refraction: sample the background offset along the edge normal, stronger near the rim), split colors very slightly at the edge, carry two opposite light edges and a soft shadow. Behind the glass flows colored silk (layered soft waves of blue, violet, pink, orange) or huge type: something worth bending. Pieces can meet, melt into each other like drops and part again. Calm springs with a little bounce. Inter.
Do: glass moving over huge type or footage; drops that merge. Avoid: glass on glass on glass, frosted cards in a grid, glass over an empty background, small text on clear glass, glow, colored borders. Never copy Apple's interfaces, icons or wallpapers.`,
  },
  {
    id: "drawn",
    name: "Drawn",
    blurb: "Colored pencil on paper, lines that boil",
    swatch: ["#f4efe1", "#2b2b30", "#e4572e"],
    rules: `DRAWN: everything looks drawn with colored pencils on paper. Paper grain, outlines that wobble and "boil" (the wobble changes 8 times a second, seeded, so it stays a pure function of time), diagonal pencil hatching inside fills, a soft offset paper shadow, a handwritten font (Gaegu or Caveat from Google Fonts), a pencil palette (red, blue, green, yellow on graphite). Animate on ones at 24 fps: quantize t to 1/24 s inside draw(t).
Do: hand-drawn icons, underline scribbles, circled numbers, arrows drawn in. Avoid: perfect gradients, glass, 1 px lines.`,
  },
  {
    id: "paper",
    name: "Paper",
    blurb: "Editorial cut paper, one deep color",
    swatch: ["#efe7da", "#1f3a2e", "#c6613f"],
    rules: `PAPER: an editorial page made of cut paper. Warm stock with grain, a serif (Newsreader or Instrument Serif), one deep color as the only strong color, sheets with a contact shadow toward one light direction, large cut-out shapes with torn or clean edges that drift slowly. Calm motion, almost no overshoot; content unfolds from its top edge like a card.
Do: one strong sentence per moment, pictures built from flat cut shapes, folds and slides, a pen stroke drawn under a word. Avoid: glows, gradients, thin technical fonts, bouncing.`,
  },
  {
    id: "glass",
    name: "Glass",
    blurb: "Frosted panels over drifting light",
    swatch: ["#7c6cff", "#38d6ff", "#ff6bc1"],
    rules: `GLASS: frosted glass panels over slowly drifting colored light (violet, cyan, pink, blue). Translucent surfaces (blur what lies behind them), a bright 1 px rim, a soft top highlight, a deep soft shadow. White text. Calm, critically damped motion; swaps with a 10 px blur. Gradients only as the light behind the glass.
Do: stacked panels, chips as smaller glass, numbers that count up. Avoid: glows and neon, hard black outlines, bouncy motion.`,
  },
  {
    id: "funny",
    name: "Funny",
    blurb: "Too much on purpose: bouncy and loud",
    swatch: ["#fff4d9", "#ff4fa3", "#2ee6d6"],
    rules: `FUNNY: everything a bit too much. Cream background with big polka dots, chunky 5 px black outlines with hard offset shadows, loud pink, cyan, lime and orange, a rounded font (Baloo 2). Bouncy springs, squash and stretch on every impact, screen shake after impacts, confetti bursts. Humor lives in the copy too, but only with my facts.
Avoid: anything that makes the real information unreadable; keep the punchline short.`,
  },
  {
    id: "pixel",
    name: "Pixel",
    blurb: "8-bit with real pixels on one grid",
    swatch: ["#1b1631", "#ff6a3d", "#fff3d6"],
    rules: `PIXEL: 8-bit with real pixels. Draw the whole frame on a small canvas (for example 1/5 of the size) with image smoothing off and scale it up, so shapes, text and sprites share one grid and nothing is anti-aliased. Night sky in an ordered dither with twinkling stars, cream panels with a one-pixel outline and hard shadow, a pixel font (Silkscreen or Press Start 2P). Motion in steps of 1/30 s; swaps through a dither pattern instead of a fade; impacts shake by whole pixels.
Do: full-frame color flips, dithered wipes, counters, big sprites drawn as rows of characters. Avoid: blur, gradients, small text, rotating text, two pixel sizes, characters or music of existing games.`,
  },
  {
    id: "terminal",
    name: "Terminal",
    blurb: "An old CRT with phosphor text",
    swatch: ["#060a07", "#8cf5a8", "#2a4a33"],
    rules: `TERMINAL: an old CRT. Phosphor text (JetBrains Mono) with a slight bloom, scanlines, a slow refresh band, dark corners, thin boxes with square corners. Critically damped motion, no overshoot; content prints from the top; a blinking block caret; text types on character by character.
Do: prompts, logs, diffs, tables, type-on. Avoid: rounded cards, photos, text under 20 px, commands or output I did not give you.`,
  },
  {
    id: "neon",
    name: "Neon",
    blurb: "Glowing tubes at night",
    swatch: ["#120a1f", "#ff3fa4", "#3ff0ff"],
    rules: `NEON: glowing tubes at night. Near-black violet, a grid that moves with the camera, shapes outlined with a tube in at most three tube colors, the room takes the tube's color. A tube stutters on for a third of a second. Outfit or another geometric sans.
Do: one or two glowing things per frame, big short words, dark pauses before a tube comes on. Avoid: glow on body text, light backgrounds.`,
  },
  {
    id: "blueprint",
    name: "Blueprint",
    blurb: "A technical drawing that measures itself",
    swatch: ["#1d4c9c", "#ffffff", "#9cc3ff"],
    rules: `BLUEPRINT: a technical drawing that measures itself. Drafting blue, a two-step grid that moves with the camera, a sheet frame with zone marks, thin white outlines, center lines, hatched accents, and dimension lines whose numbers are the real size of the shape while it changes. IBM Plex Mono. Precise motion without overshoot; parts are plotted from left to right (stroke dash offset).
Do: architecture, hardware, pipelines, exploded views, callouts with leader lines. Avoid: soft shadows, round pills, more than one accent.`,
  },
  {
    id: "ascii",
    name: "ASCII",
    blurb: "Two colors and 70 characters",
    swatch: ["#000000", "#2bd46b", "#0f3d1f"],
    rules: `ASCII: two colors and these 70 characters, nothing else: $@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,"^\`'. and the space. Render the frame as a grid of monospace cells (JetBrains Mono, about 10 px wide at 1080): light, shadow and depth come only from the choice of character (dense characters = bright). Words are big letters made of characters, at least 8 cells wide. Reverse video for the two biggest hits.
Avoid: normal text set in a font next to the art, a third color, tints, gradients, glow.`,
  },
  {
    id: "science",
    name: "Super Science",
    blurb: "Glowing science diagrams on black",
    swatch: ["#000000", "#ffffff", "#7fd4ff"],
    rules: `SUPER SCIENCE: glowing science diagrams on pure black. Everything white with a soft glow, thin and dashed lines, rings for nodes, short bold labels with a dark outline (written for this video, one or two words). Color only for meaning (for example cyan +1, red -1, yellow and lavender for two kinds). Make simple ideas look like systems: a sum becomes a flood of ones, learning becomes a walk down a landscape. The camera glides between points inside a scene; chapters change with a dip to white, a magnifying lens or a pull-back.
Avoid: colored backgrounds, gradients behind scenes, decoration colors without meaning, long text.`,
  },
];

export type AiDef = { id: AiId; name: string; maker: string; logo: string; compact: boolean; note: string };

export const AIS: AiDef[] = [
  { id: "claude", name: "Claude", maker: "Anthropic", logo: "/ai/claude.svg", compact: false, note: "If you can show artifacts, put the finished file in one HTML artifact; otherwise give it in one ```html block." },
  { id: "gpt", name: "GPT", maker: "OpenAI", logo: "/ai/gpt.svg", compact: false, note: "Give the finished file complete in one ```html code block, even if you also use a canvas or code tool." },
  { id: "kimi", name: "Kimi", maker: "Moonshot AI", logo: "/ai/kimi.svg", compact: false, note: "Give the finished file complete in one ```html block. Never shorten it with comments like \"rest unchanged\"." },
  { id: "quasar", name: "Quasar", maker: "Convergent", logo: "/ai/quasar.svg", compact: true, note: "Work in small steps. First only the questions. After my answers, write draw(t) as one small function per scene (at most 4 scenes) and give the whole file in one ```html block." },
  { id: "mistral", name: "Mistral", maker: "Mistral AI", logo: "/ai/mistral.svg", compact: true, note: "Keep the finished file complete and compact (about 600 lines at most) in one ```html block." },
  { id: "glm", name: "GLM", maker: "Z.ai", logo: "/ai/glm.svg", compact: false, note: "Plain HTML and JavaScript only, no framework. Give the finished file complete in one ```html block." },
  { id: "deepseek", name: "DeepSeek", maker: "DeepSeek", logo: "/ai/deepseek.svg", compact: false, note: "Think the plan through first, then give only the finished file complete in one ```html block, with no reasoning inside the code." },
  { id: "muse", name: "Muse", maker: "Meta", logo: "/ai/muse.svg", compact: false, note: "Plain HTML and JavaScript, no other libraries than the one the starter imports. Give the finished file complete in one ```html block." },
  { id: "qwen", name: "Qwen", maker: "Alibaba", logo: "/ai/qwen.svg", compact: false, note: "Give the finished file complete in one ```html block, with no placeholders left in it." },
];

const QUALITY_FULL = `THE BAR (the video must look like a design team made it, never generated):
1. One idea per moment, and it is big: the word or picture that matters fills 55 to 90 % of the frame's width. Nothing smaller than 2.4 % of the shorter side (3 % in 9:16). At most two text sizes in a moment, at least 3:1 apart. At most nine words on screen.
2. No default cards, bars, circles and nodes. Ask what the thing is in the real world and show that: a number is a thing with a size, a comparison is two objects at true scale, a process is one object that changes. Interfaces are shown as real interfaces, close, with real content.
3. No glow on everything. One key light with one direction for the whole scene; shadows fall away from it. Materials the eye knows (glass that bends, paper with fiber, metal with a sharp edge light, ink). One accent color, at most two, on less than a tenth of the picture.
4. Motion with weight: big things start slowly and settle long (springs with a 0.7 to 1.1 s response), small things are quick, never the same entrance twice in a row. Motions overlap. The camera moves for a reason and never stops dead; during holds it keeps a slow push of 2 to 4 %. Every transition carries something over (a shape, a color, a direction, a word). Fast and slow alternate.
5. Alive: in every moment at least three things live at once (the main action, something that idles on its own such as a line drawing itself, a cursor or a slow float, and the light or camera) and they react to each other: a pressed key sinks and something answers, typed text appears letter by letter and is then marked, an object that touches another pushes or bends it. Nothing arrives and then just stands.
6. Facts only from me. Never invent names, numbers, dates, logos or URLs: ask, or mark a placeholder clearly and tell me.
7. Sound: every visible contact has a cue and every cue has a visible cause; vary the cue types; no tonal beeps.`;

const QUALITY_COMPACT = `THE BAR:
1. One big idea per moment; the main word or picture fills most of the frame width. No tiny text (nothing under 3 % of the shorter side).
2. Show real things, not generic cards and circles. One light direction, one accent color, no glow on everything.
3. Motion with weight: springs, overlapping moves, a slow camera push during holds. Every transition carries something over.
4. Alive: in every moment at least three things move, and they react to each other.
5. Facts only from me: never invent names, numbers or links.`;

const TECH = (mode: MakeMode) => `HOW THE FILE WORKS (keep this exactly):
- One self-contained HTML file that runs offline in Chrome or Edge, except the MP4 muxer the starter imports and Google Fonts if a style needs one (wait for document.fonts.ready before drawing).
- ${mode === "new" ? "draw(t) paints the frame at second t on the canvas" : "drawFrame(t) shows the cut at second t and overlay(t) paints all graphics on top"}. It is a pure function of time: no timers, no CSS animations or transitions, no state carried between frames, Math.random only through a seeded generator. Values that move are springs and ramps of t (helpers are in the starter: spring, ramp, ease, drift, mix, clamp).
- Keep the starter's player and its Export MP4 code as they are: export draws every frame at its exact time and encodes it with WebCodecs, so the file must render the same picture for the same t.
- cues() lists the sound cues; the starter synthesizes them and mixes them with ${mode === "new" ? "the music file I can load" : "the clips' own sound and the music file I can load"}.`;

const WORKFLOW_NEW = (compact: boolean) => `HOW YOU WORK:
1. Ask first. Before any code, ask me ${compact ? "up to 5" : "6 to 10"} short questions in one message, only what my description leaves open: the format (9:16, 16:9 or 1:1), the length in seconds, the exact texts, names, numbers and the end text or link, colors if I care, the music (I can load my own file in the finished page) and whether something should follow the beat. Wait for my answers.
2. ${compact ? "Then say in three lines what the video does: how it opens, what happens, how it ends." : "Then offer 2 contrasting concepts, 3 lines each: how it opens, how the camera moves, how it ends. Never the clichés: a cursor clicking a button, a row of feature cards. I pick one."}
3. Show the plan as a table: scene, from-to seconds, what is on screen, how it moves, the transition into the next scene.
4. Then build the file from the starter below: set W, H, FPS and DUR, write draw(t) and cues(). Keep the player and export code unchanged.
5. Before you answer, check your own frames in your head at the start, middle and end of every scene: is anything cut off, too small, overlapping, empty, or standing still?`;

const WORKFLOW_EDIT = (compact: boolean) => `HOW YOU WORK (edit mode: you cut my own footage and finish it with motion graphics as code):
1. Ask first. Before any code, ask me ${compact ? "up to 6" : "8 to 12"} short questions in one message: what is in each clip and in which order I will load them; how long each clip is and which parts to keep (in and out seconds), or whether nothing may be cut; the length of the finished video and the pacing; titles and lower thirds (exact names and roles); captions: if people speak, ask me to paste what is said, with rough times if I have them, so you can write word-by-word captions; music (I can load a file) and whether the clips' own sound stays; the format (9:16 or 16:9); the end card (exact text or link); a look for the graphics if my description does not set one. Wait for my answers.
2. Show the edit decision list as a table: shot, clip number, in, out, length, punch-in or speed, transition, graphics on top. ${compact ? "" : "Offer one idea for the opening and one for the ending that make the edit feel designed, not templated."}
3. Then build the file from the starter below: fill CUT (clips by their number in the order I load them, in and out in source seconds, zoom and focus for punch-ins, speed for ramps, hold for freeze frames, trans for the transition into the shot), CAPTIONS (start, end, text on the finished timeline), overlay(t) for titles, lower thirds, labels, the end card and everything else on top, and cues(). Keep the loader, player and export code unchanged.
4. Rules of the cut: transitions sit on a beat or at the end of a sentence, never inside a word; a punch-in never cuts off a face; text over bright footage gets a shadow or a backing plate; captions show at most 3 or 4 words at a time with the spoken word marked; graphics follow the look and leave the footage in its own colors.
5. Before you answer, check the start, middle and end of every shot in your head: wrong in or out points are the most common mistake.`;

export function buildPrompt(opts: { mode: MakeMode; style: StyleId; description: string; ai: AiId }): string {
  const ai = AIS.find((a) => a.id === opts.ai) ?? AIS[0];
  const style = STYLES.find((s) => s.id === opts.style) ?? STYLES[0];
  const compact = ai.compact;
  const desc = opts.description.trim() || (opts.mode === "new" ? "(not written yet: ask me what the video is about)" : "(not written yet: ask me what my clips show and what the edit should do)");
  const starter = opts.mode === "new" ? STARTER_NEW : STARTER_EDIT;
  const parts = [
    `You are a senior motion designer who makes videos as code, with the Claudemotion method. ${opts.mode === "new" ? "Make a new motion-graphics video" : "Edit my own video clips and finish them with motion graphics"} as one HTML file that plays in the browser and exports an MP4.`,
    `WHAT I WANT:\n${desc}`,
    `THE LOOK:\n${style.rules}`,
    opts.mode === "new" ? WORKFLOW_NEW(compact) : WORKFLOW_EDIT(compact),
    compact ? QUALITY_COMPACT : QUALITY_FULL,
    TECH(opts.mode),
    `OUTPUT: ${ai.note} After the file, tell me in two lines how to use it: open it in Chrome or Edge${opts.mode === "edit" ? ", load my clips in the order of the plan" : ""}, optionally load music, press Play to check, press Export MP4. List every placeholder you had to invent.`,
    `THE STARTER (tested: it plays, loads files and exports MP4 with sound; build on it):\n\`\`\`html\n${starter}\n\`\`\``,
    `Start now with step 1: ask me your questions.`,
  ];
  return parts.join("\n\n");
}
