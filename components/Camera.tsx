"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, animate, motion, transform, useInView, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { Credits, Cta, Story, ease, friction, useFade, useStill } from "./ui";
import { APP_STORE } from "@/app/content";

// One take, as points on this section's scroll (p runs over the 600svh pin, which pins at 0.17). The whole screen is
// the viewfinder. Every scene change blinks the shutter: the iris shuts on one frame and opens on the next.
//   0.13  the iris opens on a city street after dark; focus racks in at 0.20 and holds, sharp, until 0.34
//   0.34  the shutter opens up from 1/1000 to two seconds: the headlights draw their lines
//   0.50  the front lens drops into the frame, and it rolls
//   0.64  a pose stencil; the frame pans until he fits it, and it locks at 0.745
//   0.79  the grade: Log against a look, split down the middle, stepping through looks at 0.82 / 0.88 / 0.94
// Every scroll-driven style is computed in JS (the callback form of useTransform): Motion would otherwise hand
// filter, transform and clip-path to a native scroll timeline, which misreads this tall pin and freezes them.
const at = [0, 0.34, 0.5, 0.64, 0.79];
const lookAt = [0.82, 0.88, 0.94];
const MATCH = 0.745;
// How much a wheel tick moves the take, against anywhere else on the page.
const DRAG = 0.35;
const beats = [
  { line: "After dark.", sub: "The city has just switched on. Tap anywhere to pull focus, the way you would in the app." },
  { line: "Set the shutter.", sub: "Shutter priority, ISO priority, or full manual. Slow it down and the headlights start to streak." },
  { line: "Two angles. One take.", sub: "The back camera on the street, the front camera on you, recording at once. Drag yourself anywhere." },
  { line: "Match the pose.", sub: "Pick one of 300 pose references and it sits on the viewfinder. Line it up, and the shot lines up with it." },
  { line: "Grade while you frame.", sub: "Log on one side, the look on the other. 54 built-in LUTs, or load the .cube your colorist sent." },
];
const SHUTTERS = ["1/1000", "1/500", "1/250", "1/125", "1/60", "1/48", "1/24"];
const AMBER = "#ffd60a";
const GREEN = "#30d158";
// Each look is a .cube in the app; here it's a CSS filter close enough to read on a monitor. Every grade lists the
// same functions in the same order, so the browser blends one into the next instead of cutting.
const grade = (b: number, c: number, s: number, sep: number, hue: number, g: number) =>
  `brightness(${b}) contrast(${c}) saturate(${s}) sepia(${sep}) hue-rotate(${hue}deg) grayscale(${g})`;
const LOG = grade(1.12, 0.7, 0.45, 0, 0, 0);
const looks = [
  { name: "Rec709", filter: grade(1, 1, 1, 0, 0, 0) },
  { name: "Cinematic Teal & Orange", filter: grade(1.02, 1.18, 1.3, 0.28, -14, 0) },
  { name: "Cyber Green", filter: grade(0.95, 1.2, 0.85, 0.45, 55, 0) },
  { name: "Bleach Bypass", filter: grade(0.96, 1.35, 0.35, 0, 0, 0) },
  { name: "Classic B&W", filter: grade(1.02, 1.25, 1, 0, 0, 1) },
];
// Where the subject sits in each photo, so object-cover keeps them in frame at any aspect ratio.
// The stencil is the pose photo's subject, lifted with Vision like the app does, so it shares the photo's crop.
const PHOTO = {
  street: { src: "/camera/street.webp", at: "50% 85%", focus: { x: 54, y: 82 } },
  trails: { src: "/camera/trails.webp", at: "50% 60%" },
  selfie: { src: "/camera/selfie.webp", at: "50% 30%" },
  pose: { src: "/camera/pose.webp", stencil: "/camera/stencil.png", at: "50% 60%" },
  neon: { src: "/camera/neon.webp", at: "50% 45%" },
};
const CREDITS = "Photos on Unsplash by Paul Ngan, Mark Denton, Grant Porter, Max Omen and Jezael Melgoza.";

// Chapter III, 8:21 PM. Up the stairs from the train, the whole screen becomes the camera: the iris opens on last
// light, then the shutter, the second lens, a pose stencil and the grade each get one frame of their own.
export default function Camera() {
  const pin = useRef<HTMLDivElement>(null);
  const still = useStill();
  const live = useInView(pin);
  const { scrollYProgress: p } = useScroll({ target: pin, offset: ["start end", "end end"] });
  // The scene the scroll asks for, and the one on screen: they part while the shutter is shut.
  const want = useRef(0);
  const [shown, setShown] = useState(0);
  const [look, setLook] = useState(0);
  const [matched, setMatched] = useState(false);
  const passed = useRef(0);
  const blink = useMotionValue(1);
  const split = useMotionValue(100);

  useMotionValueEvent(p, "change", (v) => {
    // Friction: while the viewfinder is up, each wheel tick moves it less, so every frame gets its moment.
    // shortcut: wheel and trackpad only (Lenis leaves touch native); the long pin carries phones.
    friction.drag = v > 0.12 && v < 0.97 ? DRAG : 1;
    const b = Math.max(0, at.findLastIndex((t) => v >= t));
    if (b !== want.current) {
      want.current = b;
      if (still) setShown(b);
      else
        animate(blink, 0, { duration: 0.22, ease: [0.5, 0, 0.75, 0] }).then(() => {
          setShown(want.current);
          animate(blink, 1, { duration: 0.6, ease });
        });
    }
    setMatched(v >= MATCH);
    // Scroll picks the look as it passes each stop; a tapped look holds until the next one.
    const l = lookAt.findLastIndex((t) => v >= t) + 1;
    if (l !== passed.current) setLook((passed.current = l));
    // The split slides in from the right edge once; after that it's yours to drag.
    // A fast jump past the window would leave the seam parked off-screen, so it still lands at the middle.
    if (v > 0.79 && (v < 0.86 || split.get() > 95)) split.set(transform(v, [0.8, 0.85], [100, 50]));
  });

  // The scene waits out the time card, like Offline Social's ride.
  const show = useFade(p, [0.1, 0.14], [0, 1]);
  const enter = useTransform(p, (v) => (still ? 1 : transform(v, [0.13, 0.19], [0, 1])));
  const aperture = useTransform(() => Math.min(enter.get(), blink.get()));
  const clip = useTransform(aperture, (t) => (t >= 1 ? "none" : `polygon(${iris(t).map(([x, y]) => `calc(50% + ${x}cqmax) calc(50% + ${y}cqmax)`).join(",")})`));
  // The exposure, 0 to 1: the shutter from 1/1000 to two seconds.
  const exposure = useTransform(p, (v) => (still ? 1 : transform(v, [0.36, 0.47], [0, 1])));

  return (
    <section id="camera" className="relative">
      <div ref={pin} className="relative h-[600svh]">
        <motion.div style={{ opacity: show }} className="sticky top-0 stage overflow-hidden bg-black text-white [container-type:size]">
          <h2 className="sr-only">Inside The Camera: manual shutter, multicam recording, a pose guide and live LUT grading</h2>
          <Blades aperture={aperture} />
          <motion.div style={{ clipPath: clip }} className="absolute inset-0">
            <Street p={p} on={shown === 0} still={still} />
            <Trails exposure={exposure} on={shown === 1} />
            <TwoUp on={shown === 2} still={still} />
            <Pose p={p} on={shown === 3} still={still} matched={matched} />
            <Grade on={shown === 4} look={look} split={split} />
            {/* Scrims for the type and the HUD, and a lens vignette. */}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[34%] bg-linear-to-b from-black/65 to-transparent" />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[64%] bg-linear-to-t from-black/90 via-black/45 to-transparent" />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_55%,rgb(0_0_0/0.45))]" />
          </motion.div>
          <Hud scene={shown} look={look} pick={setLook} rolling={shown >= 2 && live} still={still} />
        </motion.div>
      </div>

      <div className="px-4 pb-[14svh] pt-[10svh] sm:px-10">
        <Story
          className="mx-auto max-w-5xl"
          problem="One app for manual shutter. Another for LUTs, another for pose guides, another to film both sides at once. By the time you switch, the shot is gone."
          fix="The Camera puts it in one app. Shutter, ISO, white balance and focus are yours to set. It shoots ProRes, HEVC or H.264 up to Open Gate, grades live with 54 built-in LUTs or your own .cube, lines up the shot with 300 pose references, and records the front and back cameras at once."
          cta={<Cta href={APP_STORE}>Get it on the App Store</Cta>}
        />
        <p className="mx-auto mt-16 max-w-5xl font-mono text-[10px] uppercase tracking-[0.18em] opacity-40 sm:pl-[calc(7.5rem+2.5rem)]">{CREDITS}</p>
      </div>
    </section>
  );
}

// The aperture: an octagon opening from the centre and turning as it grows, sized in the viewfinder's own units
// (cqmax) so the clip and the blade lines drawn round it agree at any screen size.
const iris = (t: number) => {
  const r = t * 76;
  const rot = (1 - t) * -40;
  return Array.from({ length: 8 }, (_, k) => {
    const a = ((rot + k * 45) * Math.PI) / 180;
    return [+(r * Math.cos(a)).toFixed(2), +(r * Math.sin(a)).toFixed(2), a] as const;
  });
};

// Behind the opening: brushed blades in alternating wedges, each blade's edge one side of the octagon run on out.
function Blades({ aperture }: { aperture: MotionValue<number> }) {
  const metal = useTransform(aperture, (t) => `repeating-conic-gradient(from ${((1 - t) * -40 + 202.5).toFixed(2)}deg, #1a1a1c 0 45deg, #0d0d0f 45deg 90deg)`);
  const edges = useTransform(aperture, (t) => {
    const v = iris(t);
    return v
      .map(([x, y, a], k) => {
        const [nx, ny] = v[(k + 1) % 8];
        const d = a + (5 * Math.PI) / 8;
        return `M${x} ${y}L${(nx + Math.cos(d) * 150).toFixed(1)} ${(ny + Math.sin(d) * 150).toFixed(1)}`;
      })
      .join("");
  });
  return (
    <motion.div aria-hidden style={{ background: metal }} className="absolute inset-0">
      <svg viewBox="-50 -50 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <motion.path d={edges} fill="none" stroke="rgb(255 255 255 / 0.16)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_10%,rgb(0_0_0/0.75))]" />
    </motion.div>
  );
}

const Photo = ({ src, at, sizes = "100vw", className = "" }: { src: string; at: string; sizes?: string; className?: string }) => (
  <Image src={src} alt="" fill sizes={sizes} draggable={false} className={`select-none object-cover ${className}`} style={{ objectPosition: at }} />
);

// After dark. The street drifts closer out of focus, then focus racks in on the subject. Tap anywhere to pull focus there.
function Street({ p, on, still }: { p: MotionValue<number>; on: boolean; still: boolean }) {
  const rack = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState({ ...PHOTO.street.focus, k: 0 });
  const [af, setAf] = useState(false);
  useMotionValueEvent(p, "change", (v) => setAf(v >= 0.23));
  const blur = useTransform(p, (v) => (still ? "blur(0px)" : `blur(${transform(v, [0.2, 0.25], [14, 0]).toFixed(2)}px)`));
  const zoom = useTransform(p, (v) => (still ? 1 : transform(v, [0.13, 0.34], [1.14, 1.02])));

  const tap = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!af) return;
    const r = e.currentTarget.getBoundingClientRect();
    const pct = (v: number) => Math.min(92, Math.max(8, v * 100));
    setFocus((f) => ({ x: pct((e.clientX - r.left) / r.width), y: pct((e.clientY - r.top) / r.height), k: f.k + 1 }));
    if (!still) animate(rack.current!, { filter: ["blur(8px)", "blur(0px)"] }, { duration: 0.55, ease });
  };

  return (
    <div aria-hidden onPointerDown={tap} className={`absolute inset-0 ${on ? (af ? "cursor-crosshair" : "") : "invisible"}`}>
      <div ref={rack} className="absolute inset-0">
        <motion.div style={{ filter: blur, scale: zoom }} className="absolute inset-0">
          <Photo {...PHOTO.street} />
        </motion.div>
      </div>
      {af && (
        <motion.span
          key={focus.k}
          initial={{ scale: 1.6, opacity: 0 }}
          animate={{ scale: [1.6, 0.92, 1], opacity: 1 }}
          transition={{ duration: 0.55, ease }}
          className="absolute size-[clamp(44px,7cqmin,84px)] -translate-x-1/2 -translate-y-1/2 border-[1.5px]"
          style={{ left: `${focus.x}%`, top: `${focus.y}%`, borderColor: AMBER }}
        />
      )}
    </div>
  );
}

// A two-second exposure, built as you scroll: underexposed at 1/1000, then the full frame sweeps in behind the
// traffic, like the light trails drawing themselves while the shutter stays open.
function Trails({ exposure, on }: { exposure: MotionValue<number>; on: boolean }) {
  const base = useTransform(exposure, (t) => `brightness(${(0.2 + t * 0.25).toFixed(3)}) saturate(0.7)`);
  const mask = useTransform(exposure, (t) => `linear-gradient(100deg, #000 ${(t * 130 - 30).toFixed(1)}%, transparent ${(t * 130).toFixed(1)}%)`);
  const shutter = useTransform(exposure, (t) => SHUTTERS[Math.round(t * 6)]);
  return (
    <div aria-hidden className={`absolute inset-0 ${on ? "" : "invisible"}`}>
      <motion.div style={{ filter: base }} className="absolute inset-0">
        <Photo {...PHOTO.trails} />
      </motion.div>
      <motion.div style={{ maskImage: mask, WebkitMaskImage: mask }} className="absolute inset-0">
        <Photo {...PHOTO.trails} />
      </motion.div>
      <div className="absolute right-5 top-[42%] z-10 -translate-y-1/2 text-right sm:right-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/60 sm:text-[11px]">Shutter</p>
        <motion.p className="display mt-3 text-[clamp(84px,16cqw,260px)] leading-[0.8] tabular-nums">{shutter}</motion.p>
      </div>
    </div>
  );
}

// The front lens drops in over the rear one, like a second picture landing from the Dynamic Island. Drag it anywhere.
function TwoUp({ on, still }: { on: boolean; still: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  return (
    <div ref={frame} aria-hidden className={`absolute inset-0 ${on ? "" : "invisible"}`}>
      <Photo {...PHOTO.street} className="scale-[1.04]" />
      {on && <Pip frame={frame} still={still} />}
    </div>
  );
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

// Dragged by hand rather than with Motion's drag: its ref constraints measure layout as if the page had scrolled, so
// inside this sticky viewport they snapped the picture far below the screen. Here the bounds are on-screen rects,
// kept clear of the header above and the story below.
function Pip({ frame, still }: { frame: React.RefObject<HTMLDivElement | null>; still: boolean }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const from = useRef<{ px: number; py: number; x: number; y: number; l: number; r: number; t: number; b: number } | null>(null);
  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const f = frame.current!.getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    const [x0, y0] = [x.get(), y.get()];
    from.current = { px: e.clientX, py: e.clientY, x: x0, y: y0, l: x0 + f.left + 16 - r.left, r: x0 + f.right - 16 - r.right, t: y0 + f.top + 76 - r.top, b: y0 + f.top + f.height * 0.56 - r.bottom };
  };
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = from.current;
    if (!s || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    x.set(clamp(s.x + e.clientX - s.px, s.l, s.r));
    y.set(clamp(s.y + e.clientY - s.py, s.t, s.b));
  };
  return (
    <motion.div
      initial={still ? false : { y: "-160%", scale: 0.3, opacity: 0, filter: "blur(10px)" }}
      animate={{ y: 0, scale: 1, opacity: 1, filter: "blur(0px)" }}
      transition={{ type: "spring", stiffness: 240, damping: 24, delay: 0.3 }}
      className="absolute right-5 top-[24%] z-10 w-[clamp(118px,19cqw,280px)] sm:right-10"
    >
      <motion.div
        style={{ x, y }}
        onPointerDown={down}
        onPointerMove={move}
        className="relative aspect-[3/4] cursor-grab touch-none overflow-hidden rounded-[clamp(16px,1.8cqw,28px)] shadow-[0_40px_80px_-24px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.28)] transition-[scale] duration-200 active:scale-[1.03] active:cursor-grabbing"
      >
        <Photo {...PHOTO.selfie} sizes="280px" className="pointer-events-none" />
      </motion.div>
    </motion.div>
  );
}

// A pose stencil sits still while the frame pans under it, the way you'd walk the camera until she fits the outline.
// When she does, it locks green and fades back, out of the way of the shot.
function Pose({ p, on, still, matched }: { p: MotionValue<number>; on: boolean; still: boolean; matched: boolean }) {
  const pan = useTransform(p, (v) => (still ? 0 : transform(v, [0.66, 0.74], [1, 0])));
  const x = useTransform(pan, (t) => `${(t * 9).toFixed(2)}%`);
  const y = useTransform(pan, (t) => `${(t * -4).toFixed(2)}%`);
  const scale = useTransform(pan, (t) => 1 + t * 0.2);
  return (
    <div aria-hidden className={`absolute inset-0 ${on ? "" : "invisible"}`}>
      <motion.div style={{ x, y, scale }} className="absolute inset-0">
        <Photo src={PHOTO.pose.src} at={PHOTO.pose.at} />
      </motion.div>
      <div
        className="absolute inset-0 transition-[opacity,filter] duration-700"
        style={{ opacity: matched ? 0.35 : 1, filter: matched ? `drop-shadow(0 0 6px ${GREEN}) drop-shadow(0 0 18px ${GREEN})` : "drop-shadow(0 0 6px rgb(0 0 0 / 0.5))" }}
      >
        <Photo src={PHOTO.pose.stencil} at={PHOTO.pose.at} />
      </div>
    </div>
  );
}

// Log on the left, the look on the right, and a seam you can drag.
function Grade({ on, look, split }: { on: boolean; look: number; split: MotionValue<number> }) {
  const frame = useRef<HTMLDivElement>(null);
  const clip = useTransform(split, (v) => `inset(0 0 0 ${v}%)`);
  const left = useTransform(split, (v) => `${v}%`);
  const [pos, setPos] = useState(100);
  useMotionValueEvent(split, "change", (v) => setPos(Math.round(v)));
  const set = (v: number) => split.set(Math.min(95, Math.max(5, v)));
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const r = frame.current!.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };

  return (
    <div ref={frame} className={`absolute inset-0 ${on ? "" : "invisible"}`}>
      <div className="absolute inset-0" style={{ filter: LOG }}>
        <Photo {...PHOTO.neon} />
      </div>
      <motion.div style={{ clipPath: clip }} className="absolute inset-0">
        <div className="absolute inset-0 transition-[filter] duration-700" style={{ filter: looks[look].filter }}>
          <Photo {...PHOTO.neon} />
        </div>
      </motion.div>
      <motion.div style={{ left }} className="absolute inset-y-0 z-10 w-px bg-white/85 shadow-[0_0_12px_rgb(255_255_255/0.6)]">
        {/* Which side is untouched; the lit pill names the other. */}
        <span className="absolute right-9 top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/65 sm:right-11 sm:text-[11px]">Log</span>
        <div
          role="slider"
          tabIndex={on ? 0 : -1}
          aria-label="Compare Log with the look"
          aria-valuemin={5}
          aria-valuemax={95}
          aria-valuenow={pos}
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={move}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault();
              set(split.get() + (e.key === "ArrowLeft" ? -5 : 5));
            }
          }}
          className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none place-items-center rounded-full border border-white/50 bg-white/15 shadow-[0_10px_30px_rgb(0_0_0/0.4)] backdrop-blur-md transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          <svg viewBox="0 0 24 24" className="w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

// The viewfinder's HUD, kept to what a frame needs: credits up top with the tally once it rolls, the story bottom
// left, the looks bottom right.
function Hud({ scene, look, pick, rolling, still }: { scene: number; look: number; pick: (i: number) => void; rolling: boolean; still: boolean }) {
  const b = beats[scene];
  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      <div className="absolute inset-x-5 top-20 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2.5 sm:inset-x-10 sm:top-24">
        <Credits items={["The viewfinder", "God Mode", <span key="tag" className="hidden sm:inline">Scroll to shoot</span>]} />
        <p aria-hidden className={`flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em] transition-opacity duration-500 sm:text-[11px] ${rolling ? "opacity-100" : "opacity-0"}`}>
          <span className="size-1.5 rounded-full bg-[#ff3b30] [animation:blink_1.2s_step-end_infinite]" />
          Rec
          <Timecode on={rolling} still={still} />
        </p>
      </div>

      <div className="absolute inset-x-5 bottom-14 sm:inset-x-10 sm:bottom-[4.5rem]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="relative h-[clamp(150px,27svh,280px)] lg:flex-1">
            <AnimatePresence initial={false}>
              <motion.div
                key={scene}
                initial={{ y: 28, opacity: 0, filter: "blur(10px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.8, ease, delay: 0.15 } }}
                exit={{ y: -12, opacity: 0, filter: "blur(6px)", transition: { duration: 0.3 } }}
                className="absolute inset-0 flex flex-col justify-end"
              >
                <p className="display max-w-[11ch] text-balance text-[clamp(46px,7vw,128px)]">{b.line}</p>
                <p className="mt-4 max-w-[34ch] text-pretty font-serif text-[clamp(17px,1.6vw,26px)] italic leading-snug text-white/75 sm:mt-5">{b.sub}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <Looks look={look} pick={pick} on={scene === 4} />
        </div>

      </div>
    </div>
  );
}

// HH:MM:SS:FF at 24 fps, from the moment it rolls.
const tc = (f: number) => [Math.floor(f / 86400), Math.floor(f / 1440) % 60, Math.floor(f / 24) % 60, f % 24].map((n) => String(n).padStart(2, "0")).join(":");

function Timecode({ on, still }: { on: boolean; still: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (!on || still) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      el.textContent = tc(Math.floor(((t - t0) / 1000) * 24));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.textContent = tc(0);
    };
  }, [on, still]);
  return (
    <span ref={ref} className="tabular-nums">
      {tc(0)}
    </span>
  );
}

// The looks, as glass pills: scroll steps through them, and any one can be tapped on. Bottom right on a wide screen,
// a scrolling row over the story on a phone.
function Looks({ look, pick, on }: { look: number; pick: (i: number) => void; on: boolean }) {
  return (
    <div
      role="group"
      aria-label="Looks"
      inert={!on}
      className={`pointer-events-auto -mx-5 flex shrink-0 gap-2 overflow-x-auto px-5 transition-[opacity,translate] duration-700 ease-[var(--ease-out)] [scrollbar-width:none] sm:-mx-10 sm:px-10 lg:mx-0 lg:max-w-[24rem] lg:flex-wrap lg:justify-end lg:px-0 ${
        on ? "opacity-100" : "translate-y-2 opacity-0"
      }`}
    >
      {looks.map((l, i) => (
        <button
          key={l.name}
          type="button"
          aria-pressed={look === i}
          onClick={() => pick(i)}
          className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2.5 font-mono text-[10px] uppercase leading-none tracking-[0.16em] backdrop-blur-md transition-[background-color,color,border-color,scale] duration-300 active:scale-95 sm:text-[11px] ${
            look === i ? "border-white bg-white text-black" : "border-white/25 bg-white/[0.06] hover:border-white/50 hover:bg-white/15"
          }`}
        >
          {l.name}
        </button>
      ))}
    </div>
  );
}
