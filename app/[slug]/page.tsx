import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Ld, breadcrumb } from "@/components/Doc";
import { Cta, Reveal } from "@/components/ui";
import { APP_STORE } from "../content";
import { guideBySlug, guides } from "../guides";

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const g = guideBySlug[(await params).slug];
  if (!g) return {};
  return {
    title: { absolute: g.title },
    description: g.description,
    alternates: { canonical: `/${g.slug}` },
    openGraph: { type: "article", url: `/${g.slug}`, siteName: "The Camera", title: g.title, description: g.description },
    twitter: { card: "summary_large_image", title: g.title, description: g.description },
  };
}

const Eyebrow = ({ children }: { children: React.ReactNode }) => <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60 sm:text-[11px]">{children}</p>;

// One search question, answered in the first sentence, then the proof, the FAQ, and the way to the App Store.
export default async function GuidePage({ params }: PageProps<"/[slug]">) {
  const g = guideBySlug[(await params).slug];
  if (!g) notFound();
  return (
    <main className="px-4 pb-24 pt-32 sm:px-10 sm:pt-40">
      <Ld data={breadcrumb(g.nav, `/${g.slug}`)} />
      <Ld data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <article className="mx-auto max-w-3xl">
        <Reveal>
          <Eyebrow>{g.nav}</Eyebrow>
          <h1 className="display mt-4 text-[clamp(48px,9vw,112px)]">{g.h1}</h1>
          <p className="mt-8 text-pretty font-serif text-[clamp(21px,2.4vw,28px)] italic leading-snug opacity-90">{g.answer}</p>
          <div className="mt-8">
            <Cta href={APP_STORE}>Get it on the App Store</Cta>
          </div>
        </Reveal>

        <section className="mt-16">
          <h2 className="sr-only">What you get</h2>
          <ul className="divide-y divide-fg/10 border-y border-fg/10">
            {g.points.map((p) => (
              <li key={p} className="flex gap-4 py-4 text-[16px] leading-relaxed opacity-85">
                <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
                {p}
              </li>
            ))}
          </ul>
        </section>

        {g.steps && (
          <section className="mt-14">
            <h2 className="display text-[clamp(36px,5vw,56px)]">Step by step</h2>
            <ol className="mt-6 space-y-4">
              {g.steps.map((s, i) => (
                <li key={s} className="flex gap-4 text-[16px] leading-relaxed opacity-85">
                  <span className="font-mono text-[12px] tabular-nums leading-[1.9] opacity-50">0{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </section>
        )}

        {g.table && (
          <section className="mt-14">
            <h2 className="display text-[clamp(36px,5vw,56px)]">Side by side</h2>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] opacity-50">As of {g.table.asOf}</p>
            <div className="-mx-4 mt-6 overflow-x-auto px-4 sm:mx-0 sm:px-0">
              <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-fg/20">
                    {g.table.head.map((h) => (
                      <th key={h} scope="col" className="py-3 pr-4 font-mono text-[10px] font-normal uppercase tracking-[0.18em] opacity-60">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {g.table.rows.map((r, i) => (
                    <tr key={r[0]} className={`border-b border-fg/10 ${i ? "opacity-75" : "text-accent"}`}>
                      {r.map((c, j) => (j ? <td key={j} className="py-3 pr-4 leading-snug">{c}</td> : <th key={j} scope="row" className="py-3 pr-4 font-medium">{c}</th>))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed opacity-50">{g.table.note}</p>
          </section>
        )}

        <section className="mt-14">
          <h2 className="display text-[clamp(36px,5vw,56px)]">Questions</h2>
          <div className="mt-6 border-t border-fg/10">
            {g.faq.map((f) => (
              <div key={f.q} className="border-b border-fg/10 py-5">
                <h3 className="text-[17px] font-medium">{f.q}</h3>
                <p className="mt-2 text-[15px] leading-relaxed opacity-70">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Related</Eyebrow>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.related.map((s) => (
                <li key={s}>
                  <Link href={`/${s}`} className="inline-flex rounded-full border border-fg/20 px-4 py-2.5 font-mono text-[11px] uppercase leading-none tracking-[0.16em] transition-colors hover:border-fg/60">
                    {guideBySlug[s].nav}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Cta href={APP_STORE}>Get it on the App Store</Cta>
        </section>
      </article>
    </main>
  );
}
