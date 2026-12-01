import Image from "next/image";
import Link from "next/link";
import { APP_STORE } from "@/app/content";
import { guides } from "@/app/guides";

const nav = [
  { href: "/#features", label: "Features" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/support", label: "Support" },
];

// The page frame every route shares: the mark and a short nav up top, the legal links below.
export default function Chrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-black/55 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-10">
          <Link href="/" className="flex items-center gap-2.5 rounded-lg" aria-label="The Camera: God Mode, home">
            <Image src="/app-icon.png" alt="" width={32} height={32} className="rounded-[9px] ring-1 ring-white/15" priority />
            <span className="display text-[20px] tracking-[0.04em]" style={{ fontVariationSettings: '"wdth" 80' }}>
              The Camera
            </span>
          </Link>
          <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="hidden rounded-full px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] opacity-70 transition-opacity hover:opacity-100 sm:block">
                {n.label}
              </Link>
            ))}
            <a
              href={APP_STORE}
              className="ml-1 rounded-full bg-fg px-4 py-2.5 font-mono text-[11px] uppercase leading-none tracking-[0.16em] text-bg transition-[background-color,scale] duration-300 hover:bg-white active:scale-95"
            >
              Get the app
            </a>
          </nav>
        </div>
      </header>
      {children}
      <footer className="border-t border-fg/10 px-4 pb-12 pt-10 sm:px-10">
        <nav aria-label="Guides" className="mx-auto mb-10 flex max-w-6xl flex-wrap gap-x-5 gap-y-2.5 text-[14px]">
          {guides.map((g) => (
            <Link key={g.slug} href={`/${g.slug}`} className="opacity-55 transition-opacity hover:opacity-100">
              {g.nav}
            </Link>
          ))}
        </nav>
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-[0.18em]">
            {[
              ["/support", "Support"],
              ["/privacy", "Privacy"],
              ["/terms", "Terms"],
              [APP_STORE, "App Store"],
            ].map(([href, label]) => (
              <Link key={label} href={href} className="opacity-70 transition-opacity hover:opacity-100">
                {label}
              </Link>
            ))}
          </nav>
          <p className="text-[13px] opacity-50">
            © 2026 The Camera. A{" "}
            <a href="https://finalcommit.dev" className="underline underline-offset-2 hover:opacity-100">
              finalcommit
            </a>{" "}
            project. Not affiliated with Apple Inc.
          </p>
        </div>
      </footer>
    </>
  );
}
