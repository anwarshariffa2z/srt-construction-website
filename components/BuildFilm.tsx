"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const FRAMES = ["film-1-land", "film-2-foundation", "film-3-structure", "film-4-finished"];
// Scroll progress at which each frame starts and ends fading in.
const FADES = [[0, 0], [0.08, 0.28], [0.36, 0.56], [0.64, 0.84]];
const ramp = (p: number, [a, b]: number[]) => (b === 0 ? 1 : Math.min(1, Math.max(0, (p - a) / (b - a))));

/** Scrolling builds the house: land, foundation, structure, finished home. */
export function BuildFilm({ steps, note, tagline, children }: { steps: string[]; note: string; tagline: string; children: React.ReactNode }) {
  const box = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = box.current;
      if (!el) return;
      const room = el.offsetHeight - window.innerHeight;
      setP(room > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / room)) : 0);
    };
    const onScroll = () => { raf ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const shown = FADES.map((f) => ramp(p, f));
  const step = shown.reduce((last, v, i) => (v > 0.5 ? i : last), 0);
  const intro = 1 - ramp(p, [0.1, 0.26]);
  const outro = ramp(p, [0.82, 0.94]);

  return (
    <section ref={box} className="relative h-[320vh] motion-reduce:h-svh bg-ink text-white">
      <div className="sticky top-0 h-svh overflow-hidden">
        {FRAMES.map((f, i) => (
          <Image key={f} src={`/images/${f}.webp`} alt="" fill priority={i === 0} loading={i === 0 ? undefined : "eager"} sizes="100vw" className={`object-cover ${i === 3 ? "motion-reduce:!opacity-100" : ""}`} style={{ opacity: shown[i] }} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/60" />
        <div className="wrap absolute inset-0 flex flex-col items-center justify-center text-center" style={{ opacity: intro, visibility: intro === 0 ? "hidden" : "visible" }}>
          {children}
        </div>
        <p aria-hidden={outro < 0.5} className="wrap absolute inset-x-0 bottom-36 bold-2 motion-reduce:hidden" style={{ opacity: outro }}>{tagline}</p>
        <div className="wrap absolute inset-x-0 bottom-8">
          <ol className="grid grid-cols-4 gap-2 md:gap-4 text-xs md:text-sm motion-reduce:hidden">
            {steps.map((s, i) => (
              <li key={s} aria-current={i === step ? "step" : undefined} className={`border-t-2 pt-2 transition-colors ${i <= step ? "border-sky text-white" : "border-white/35 text-white/75"}`}>{s}</li>
            ))}
          </ol>
          <p className="mt-3 text-xs text-white/75">{note}</p>
        </div>
      </div>
    </section>
  );
}
