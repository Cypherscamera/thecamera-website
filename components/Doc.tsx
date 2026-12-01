import { SITE } from "@/app/content";

// JSON-LD script; escapes "<" so content can't close the tag.
export const Ld = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;

export const breadcrumb = (name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "The Camera: God Mode", item: SITE },
    { "@type": "ListItem", position: 2, name, item: `${SITE}${path}` },
  ],
});

// The long-form page frame: privacy, terms and support all set the same way.
export default function Doc({ eyebrow, title, path, updated, children }: { eyebrow: string; title: string; path: string; updated?: string; children: React.ReactNode }) {
  return (
    <main className="px-4 pb-24 pt-32 sm:px-10 sm:pt-40">
      <Ld data={breadcrumb(title, path)} />
      <article className="mx-auto max-w-3xl">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60 sm:text-[11px]">{eyebrow}</p>
        <h1 className="display mt-4 text-[clamp(52px,10vw,120px)]">{title}</h1>
        {updated && <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] opacity-50">Last updated {updated}</p>}
        <div className="prose-doc mt-10 text-[16px]">{children}</div>
      </article>
    </main>
  );
}
