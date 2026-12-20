"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/motion";
import { Tick } from "@/components/sketch/doodles";
import { CopyIcon } from "@/components/ui/icons";
import { AIS, STYLES, buildPrompt, type AiId, type MakeMode, type StyleId } from "@/lib/make/prompt";

const MODES: { id: MakeMode; name: string; line: string }[] = [
  { id: "new", name: "New video", line: "Motion graphics from an idea: launches, explainers, loops, titles." },
  { id: "edit", name: "Edit my clips", line: "Your own footage, cut and finished with titles, captions and transitions." },
];

const PLACEHOLDER: Record<MakeMode, string> = {
  new: "A 20-second launch teaser for my app “Nova”, a calendar that plans your week by itself. Dark, calm, one orange accent. End on nova.app.",
  edit: "Three clips from our product launch: me talking to the camera, a screen recording of the app, a shot of the team. Make it a 45-second vertical edit with captions and our name at the end.",
};

/**
 * For people without Claude Code or the plugin: pick new or edit, a look (or auto-style), describe the video
 * and pick an AI. The result is one prompt that carries the plugin's method and a tested starter file.
 */
export function MakeStudio() {
  const [mode, setMode] = useState<MakeMode>("new");
  const [style, setStyle] = useState<StyleId>("auto");
  const [ai, setAi] = useState<AiId>("claude");
  const [desc, setDesc] = useState("");
  const [copied, setCopied] = useState(false);

  const prompt = useMemo(() => buildPrompt({ mode, style, description: desc, ai }), [mode, style, desc, ai]);
  const aiDef = AIS.find((a) => a.id === ai) ?? AIS[0];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = prompt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="make" aria-labelledby="make-title" className="mx-auto max-w-[1440px] scroll-mt-[var(--header-h)] px-4 pb-28 sm:px-6 lg:px-10 lg:pb-40">
      <Reveal className="border-t border-line pt-6">
        <p className="eyebrow">No Claude Code, no plugin</p>
        <h2 id="make-title" className="mt-4 max-w-[18ch] font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[0.95] tracking-[-0.035em] text-ink">
          Make one with <span className="italic font-light">any</span> AI.
        </h2>
        <p className="mt-6 max-w-[40rem] text-[17px] leading-relaxed text-ink-2 text-pretty">
          Pick what you are making, a look and the AI you use. You get one prompt that carries the whole Claudemotion
          method: the questions it asks first, the quality bar, the style, and a tested starter file that plays in the
          browser and exports an MP4 with sound.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-12 lg:col-span-7">
          {/* 1: new or edit */}
          <Step n={1} title="What are you making?">
            <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Mode">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={mode === m.id}
                  onClick={() => setMode(m.id)}
                  className={`rounded-[18px] border p-5 text-left transition-colors duration-200 ${
                    mode === m.id ? "border-ink bg-card shadow-[0_1px_0_var(--line)]" : "border-line hover:border-line-strong"
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span className="font-serif text-[26px] leading-none tracking-[-0.02em] text-ink">{m.name}</span>
                    <Dot on={mode === m.id} />
                  </span>
                  <span className="mt-3 block text-[14.5px] leading-snug text-ink-2">{m.line}</span>
                </button>
              ))}
            </div>
          </Step>

          {/* 2: the look */}
          <Step n={2} title="Pick a look">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3" role="radiogroup" aria-label="Look">
              {STYLES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="radio"
                  aria-checked={style === s.id}
                  onClick={() => setStyle(s.id)}
                  className={`group rounded-[14px] border px-3.5 py-3 text-left transition-colors duration-200 ${
                    style === s.id ? "border-ink bg-card" : "border-line hover:border-line-strong"
                  } ${s.id === "auto" ? "col-span-2 sm:col-span-3" : ""}`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="flex -space-x-1.5" aria-hidden>
                      {s.swatch.map((c, i) => (
                        <span key={i} className="size-4 rounded-full border border-black/10" style={{ background: c }} />
                      ))}
                    </span>
                    <span className="text-[15px] font-medium text-ink">{s.name}</span>
                    {s.id === "auto" && <span className="ml-auto rounded-full bg-clay-soft/80 px-2 py-0.5 text-[11.5px] text-clay-deep">recommended</span>}
                  </span>
                  <span className="mt-1.5 block text-[13px] leading-snug text-ink-3">{s.blurb}</span>
                </button>
              ))}
            </div>
          </Step>

          {/* 3: the description */}
          <Step n={3} title="Describe it">
            <label className="sr-only" htmlFor="make-desc">
              Description
            </label>
            <textarea
              id="make-desc"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows={5}
              placeholder={PLACEHOLDER[mode]}
              className="w-full resize-y rounded-[18px] border border-line bg-card px-5 py-4 text-[16px] leading-relaxed text-ink placeholder:text-ink-3/80 focus:border-ink focus:outline-none"
            />
            <p className="mt-2 text-[13px] text-ink-3">
              Names, numbers, links and the end text you want. Whatever is missing, the AI asks you before it writes code.
            </p>
          </Step>

          {/* 4: the AI */}
          <Step n={4} title="Which AI do you use?">
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5" role="radiogroup" aria-label="AI">
              {AIS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  role="radio"
                  aria-checked={ai === a.id}
                  onClick={() => setAi(a.id)}
                  className={`flex flex-col items-center gap-2 rounded-[16px] border px-2 py-4 transition-colors duration-200 ${
                    ai === a.id ? "border-ink bg-card" : "border-line hover:border-line-strong"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.logo} alt="" width={30} height={30} className="size-[30px]" />
                  <span className="text-[14px] font-medium leading-none text-ink">{a.name}</span>
                  <span className="text-[11.5px] leading-none text-ink-3">{a.maker}</span>
                </button>
              ))}
            </div>
          </Step>
        </div>

        {/* the prompt */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[18px] border border-line bg-card lg:sticky lg:top-[calc(var(--header-h)+24px)]">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <span className="eyebrow">Your prompt for {aiDef.name}</span>
              <span className="text-[12.5px] text-ink-3 tabular-nums">{prompt.length.toLocaleString("en-US")} characters</span>
            </div>
            <pre className="max-h-[440px] overflow-x-hidden overflow-y-auto px-5 py-5 font-mono text-[12.5px] leading-[1.75] whitespace-pre-wrap [overflow-wrap:anywhere] text-ink-2 selection:bg-clay-soft">
              {prompt}
            </pre>
            <div className="border-t border-line px-5 pt-4 pb-5">
              <button type="button" onClick={copy} className={`btn w-full ${copied ? "bg-olive-soft text-ink" : "btn-primary"}`}>
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span key="done" className="inline-flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                      <Tick className="size-5 text-olive" strokeWidth={2.6} />
                      Copied to clipboard
                    </motion.span>
                  ) : (
                    <motion.span key="idle" className="inline-flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                      <CopyIcon className="size-[18px]" />
                      Copy prompt
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              <ol className="mt-4 space-y-1.5 text-[13.5px] leading-snug text-ink-2">
                <li>1. Paste it into a new {aiDef.name} chat and answer its questions.</li>
                <li>2. Save the HTML file it writes and open it in Chrome or Edge.</li>
                <li>3. {mode === "edit" ? "Load your clips, press Play to check, then Export MP4." : "Press Play to check, then Export MP4."}</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 flex items-baseline gap-3">
        <span className="font-serif text-[22px] leading-none text-clay italic">{n}</span>
        <span className="text-[17px] font-medium text-ink">{title}</span>
      </h3>
      {children}
    </div>
  );
}

function Dot({ on }: { on: boolean }) {
  return (
    <span className={`grid size-5 place-items-center rounded-full border ${on ? "border-ink" : "border-line-strong"}`} aria-hidden>
      <span className={`size-2.5 rounded-full transition-transform duration-200 ${on ? "scale-100 bg-ink" : "scale-0 bg-ink"}`} />
    </span>
  );
}
