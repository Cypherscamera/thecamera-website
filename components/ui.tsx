"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { motion, transform, useTransform, type HTMLMotionProps, type MotionValue } from "motion/react";

export const ease = [0.16, 1, 0.3, 1] as const;

// Reduced-motion preference that hydrates cleanly: the server and the first client render both say "no",
// then it switches. (Motion's own hook says null on the server and true on the client, which breaks hydration.)
const query = "(prefers-reduced-motion: reduce)";
export const useStill = () =>
  useSyncExternalStore(
    (cb) => {
      const m = matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => matchMedia(query).matches,
    () => false,
  );

// Scales every wheel tick (Smooth reads it); a scene raises the friction while it wants the scroll slower.
export const friction = { drag: 1 };

// Scroll-linked opacity computed in JS. Motion would otherwise hand opacity to a native ViewTimeline,
// which misreads tall pinned sections and leaves them invisible.
export const useFade = (p: MotionValue<number>, input: number[], output: number[]) => useTransform(p, (v) => transform(v, input, output));

// Fade-and-rise on first sight. Transform and opacity only, so it stays on the compositor.
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.1, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// The one way out to a project: an outlined poster pill in the chapter's own ink. Fills on hover.
export function Cta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/cta display inline-flex items-center gap-3 rounded-full border-[1.5px] border-current px-6 py-3.5 text-[17px] leading-none tracking-[0.06em] transition-[background-color,color] duration-300 hover:bg-fg hover:text-bg focus-visible:bg-fg focus-visible:text-bg"
      style={{ fontVariationSettings: '"wdth" 85' }}
    >
      {children}
      <span className="transition-transform duration-300 ease-[var(--ease-out)] group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5">{"↗︎"}</span>
    </a>
  );
}

// Poster credits: the small print every chapter opens with, always set the same way.
export function Credits({ items, className = "" }: { items: React.ReactNode[]; className?: string }) {
  return (
    <p className={`flex flex-wrap gap-x-5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.22em] sm:text-[11px] ${className}`}>
      {items.map((t, i) => (
        <span key={i} className={i ? "opacity-60" : undefined}>
          {t}
        </span>
      ))}
    </p>
  );
}

// Every chapter's story in the same two beats: what kept me up, and what I built about it.
export function Story({ problem, fix, cta, className = "" }: { problem: React.ReactNode; fix: React.ReactNode; cta: React.ReactNode; className?: string }) {
  return (
    <div className={`grid gap-x-10 gap-y-4 sm:grid-cols-[7.5rem_1fr] ${className}`}>
      <Reveal>
        <p className="pt-2 font-mono text-[10px] uppercase tracking-[0.22em] opacity-60 sm:text-[11px]">The problem</p>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="max-w-[30ch] text-pretty font-serif text-[clamp(24px,2.6vw,38px)] italic leading-[1.12]">{problem}</p>
      </Reveal>
      <Reveal delay={0.1} className="mt-6 sm:mt-8">
        <p className="pt-1 font-mono text-[10px] uppercase tracking-[0.22em] opacity-60 sm:text-[11px]">The fix</p>
      </Reveal>
      <Reveal delay={0.15} className="sm:mt-8">
        <p className="max-w-[44ch] text-pretty text-[16px] leading-relaxed opacity-80 sm:text-[17px]">{fix}</p>
        <div className="mt-7">{cta}</div>
      </Reveal>
    </div>
  );
}

// Poster type that breathes: each letter widens as the pointer comes near (Archivo's width axis),
// and when nobody is pointing, a slow swell rolls through on its own.
export function Bulge({
  as: Tag = "div",
  lines,
  className = "",
  lineClassName = "",
  min = 62,
  max = 112,
}: {
  as?: "div" | "h1" | "h2" | "p";
  lines: { text: string; size: string; className?: string; motion?: HTMLMotionProps<"span"> }[];
  className?: string;
  lineClassName?: string;
  min?: number;
  max?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  const still = useStill();

  useEffect(() => {
    const el = host.current!;
    const spans = [...el.querySelectorAll<HTMLSpanElement>("[data-l]")];
    const cur = spans.map(() => min);
    const ptr = { x: 0, y: 0, at: -1e9 };
    let raf = 0;
    let on = false;
    const move = (e: PointerEvent) => Object.assign(ptr, { x: e.clientX, y: e.clientY, at: performance.now() });
    const tick = (t: number) => {
      const r = el.getBoundingClientRect();
      const idle = t - ptr.at > 2200;
      // Idle: a swell drifts left to right across the block, every few seconds.
      const px = idle ? r.left + ((t / 5200) % 1.4 - 0.2) * r.width : ptr.x;
      const py = idle ? r.top + r.height * 0.5 : ptr.y;
      const reach = Math.max(innerWidth * 0.16, 140);
      // Narrow screens have no slack for wider letters, so the swell stays gentle there.
      const room = Math.min(Math.max((innerWidth - 360) / 900, 0.25), 1);
      spans.forEach((s, i) => {
        const b = s.getBoundingClientRect();
        const d = Math.hypot(b.left + b.width / 2 - px, (b.top + b.height / 2 - py) * (idle ? 0.2 : 1));
        const goal = min + (max - min) * room * Math.exp(-((d / reach) ** 2)) * (idle ? 0.5 : 1);
        cur[i] += (goal - cur[i]) * 0.12;
        s.style.fontVariationSettings = `"wdth" ${cur[i].toFixed(1)}`;
      });
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (on && !still) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("pointermove", move);
    };
  }, [min, max, still]);

  return (
    <Tag ref={host as React.RefObject<HTMLDivElement>} className={className}>
      <span className="sr-only">{lines.map((l) => l.text).join(" ")}</span>
      {lines.map((l) => (
        // Each line sits in its own clip, so it can rise into place or slide out of frame.
        <span key={l.text} aria-hidden className="block overflow-hidden pt-[0.06em]">
          <motion.span {...l.motion} className={`display block whitespace-pre ${lineClassName} ${l.className ?? ""}`} style={{ fontSize: l.size, ...l.motion?.style }}>
          {l.text.split("").map((c, i) =>
            // Condensed caps set their own word space far too tight; a fixed gap keeps the words apart.
            c === " " ? (
              <span key={i} className="inline-block w-[0.26em]" />
            ) : (
              <span key={i} data-l className="inline-block" style={{ fontVariationSettings: `"wdth" ${min}` }}>
                {c}
              </span>
            ),
          )}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
