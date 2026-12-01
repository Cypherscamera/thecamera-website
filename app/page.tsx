import Link from "next/link";
import Image from "next/image";
import Camera from "@/components/Camera";
import { Bulge, Credits, Cta, Reveal } from "@/components/ui";
import { APP_STORE, faq, features, plans } from "./content";

const Eyebrow = ({ children }: { children: React.ReactNode }) => <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60 sm:text-[11px]">{children}</p>;

export default function Home() {
  return (
    <main>
      {/* Hero: the iris, the name, the one way out. */}
      <section className="relative grid min-h-[100svh] place-items-center overflow-hidden px-4 pb-16 pt-28 sm:px-10">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-[46%] size-[min(120vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(220_225_255/0.16),transparent_62%)] [animation:breathe_7s_ease-in-out_infinite]" />
        <div className="relative flex flex-col items-center text-center">
          <Reveal>
            <Image src="/app-icon.png" alt="The Camera app icon: light through an iris" width={112} height={112} priority className="rounded-[26px] shadow-[0_30px_80px_-20px_rgb(200_210_255/0.35)] ring-1 ring-white/15" />
          </Reveal>
          <Bulge
            as="h1"
            className="mt-8"
            lines={[
              { text: "The Camera", size: "clamp(64px,15vw,200px)" },
              { text: "God Mode", size: "clamp(64px,15vw,200px)", className: "text-accent" },
            ]}
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-7 max-w-[36ch] text-pretty font-serif text-[clamp(20px,2.4vw,30px)] italic leading-snug opacity-85">
              Front and back cameras at once. Full manual. 54 looks. One app.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-9 flex flex-col items-center gap-5">
            <Cta href={APP_STORE}>Get it on the App Store</Cta>
            <Credits className="justify-center" items={["iPhone", "iOS 26+", "Optimized for iPhone Duo"]} />
          </Reveal>
        </div>
        <p aria-hidden className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.22em] opacity-40">
          Scroll to shoot ↓
        </p>
      </section>

      <Camera />

      <section id="features" className="scroll-mt-20 px-4 py-24 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Eyebrow>Everything in the app</Eyebrow>
            <h2 className="display mt-4 max-w-[14ch] text-[clamp(44px,7vw,104px)]">One camera. Every tool.</h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-fg/10 bg-fg/10 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.06} className="h-full">
                <article className="group h-full bg-bg p-7 transition-colors duration-500 hover:bg-[#15120f] sm:p-8">
                  <p className="font-mono text-[11px] tabular-nums opacity-40">0{i + 1}</p>
                  <h3 className="display mt-3 text-[40px] transition-colors duration-500 group-hover:text-accent">{f.title}</h3>
                  <ul className="mt-5 space-y-2 text-[15px] leading-relaxed opacity-75">
                    {f.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-10 max-w-[60ch] text-[15px] leading-relaxed opacity-60">
              No account. No tracking. Your footage stays on your device. <Link href="/privacy" className="underline underline-offset-2 hover:opacity-100">Privacy policy</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-20 px-4 py-24 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Eyebrow>The Camera Pro</Eyebrow>
            <h2 className="display mt-4 text-[clamp(44px,7vw,104px)]">Pricing</h2>
            <p className="mt-5 max-w-[48ch] text-[16px] leading-relaxed opacity-75">One subscription unlocks the whole app. Billed through your Apple ID.</p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {plans.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <article className={`relative rounded-3xl border p-8 transition-[translate,border-color] duration-500 hover:-translate-y-1 ${i ? "border-accent/60" : "border-fg/15 hover:border-fg/35"}`}>
                  {i ? <p className="absolute right-6 top-6 rounded-full bg-accent px-3 py-1.5 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-white">Free trial</p> : null}
                  <Eyebrow>{p.name}</Eyebrow>
                  <p className="mt-5 flex items-baseline gap-2">
                    <span className="display text-[clamp(64px,9vw,96px)] tabular-nums">{p.price}</span>
                    <span className="font-mono text-[12px] uppercase tracking-[0.18em] opacity-60">/ {p.per}</span>
                  </p>
                  <p className="mt-4 text-[15px] opacity-75">{p.note}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 max-w-[70ch] text-[13px] leading-relaxed opacity-50">
            Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. Manage or cancel in iPhone Settings. See the{" "}
            <Link href="/terms" className="underline underline-offset-2">
              terms
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 px-4 py-24 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="display mt-4 text-[clamp(44px,7vw,104px)]">FAQ</h2>
          </Reveal>
          <div className="border-t border-fg/10">
            {faq.map((f) => (
              <details key={f.q} className="group border-b border-fg/10">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="mt-0.5 font-mono text-[18px] leading-none opacity-50 transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="-mt-1 max-w-[62ch] pb-6 text-[15px] leading-relaxed opacity-70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-28 pt-12 text-center sm:px-10">
        <Reveal className="flex flex-col items-center">
          <h2 className="display text-[clamp(52px,10vw,150px)]">
            Roll <span className="text-accent">camera.</span>
          </h2>
          <div className="mt-10">
            <Cta href={APP_STORE}>Get it on the App Store</Cta>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
