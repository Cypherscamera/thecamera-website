// The long-form page frame: privacy, terms and support all set the same way.
export default function Doc({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated?: string; children: React.ReactNode }) {
  return (
    <main className="px-4 pb-24 pt-32 sm:px-10 sm:pt-40">
      <article className="mx-auto max-w-3xl">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60 sm:text-[11px]">{eyebrow}</p>
        <h1 className="display mt-4 text-[clamp(52px,10vw,120px)]">{title}</h1>
        {updated && <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] opacity-50">Last updated {updated}</p>}
        <div className="prose-doc mt-10 text-[16px]">{children}</div>
      </article>
    </main>
  );
}
