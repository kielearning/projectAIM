"use client";
import Link from "next/link";
import { useLang } from "./LangProvider";

// Bagian atas halaman: breadcrumb, judul besar, kalimat pengantar
export default function PageHero({ title, sub , foto}) {
  const { t } = useLang();
  return (
    <section className={`hero relative ... ${foto ? `hero-foto hero-${foto} items-center justify-center text-center` : ""}`}>
      <p className="fx text-xs uppercase tracking-[.28em]"><Link href="/" className="hover:text-ac">{t.n1}</Link> / <span className="text-ac">{title}</span></p>
      <h1 className="fx my-3 text-6xl font-medium uppercase tracking-wide md:text-8xl" style={{ animationDelay: ".15s" }}>{title}</h1>
      <p className="fx max-w-[44ch] text-mu" style={{ animationDelay: ".3s" }}>{sub}</p>
    </section>
  );
}
