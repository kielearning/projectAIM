"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { PROJECTS } from "../lib/data";

const CATS = ["all", "villa", "residential", "commercial", "interior"];

// home = tampilan ringkas di Beranda (judul, 6 proyek, tautan "Lihat Semua"). Tanpa home = daftar lengkap.
export default function Portfolio({ t, home }) {
  const [cat, setCat] = useState("all");
  const [gone, setGone] = useState(true); // true = kartu yang tersaring sudah disembunyikan
  const [seen, setSeen] = useState({}); // kartu yang sudah pernah masuk ke layar
  const grid = useRef(null);
  const list = home ? PROJECTS.slice(0, 6) : PROJECTS;

  // Saat kartu masuk ke layar, tandai agar animasi slide-in berjalan
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setSeen((s) => ({ ...s, [e.target.dataset.n]: true }));
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    grid.current.querySelectorAll("[data-n]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const pick = (c) => {
    setCat(c);
    setGone(false);
    setTimeout(() => setGone(true), 550); // tunggu animasi fade selesai
  };

  return (
    <section id="portfolio" className="px-5 pb-18 pt-8 md:px-12">
      <div className="mx-auto max-w-7xl">
        {home && <Reveal as="h2" className="mb-8 text-center text-4xl font-medium uppercase md:text-5xl">{t.wk}</Reveal>}
        <Reveal className="mb-6 flex gap-8 overflow-x-auto border-b border-ln [scrollbar-width:none] md:justify-center">
          {CATS.map((c, i) => (
            <button
              key={c}
              onClick={() => pick(c)}
              className={`relative whitespace-nowrap py-3.5 text-xs uppercase tracking-[.22em] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-ac after:transition-transform after:duration-300 ${cat === c ? "text-fg after:scale-x-100" : "text-mu after:scale-x-0"}`}
            >
              {t["t" + i]}
            </button>
          ))}
        </Reveal>
        <div ref={grid} className="grid gap-1 md:grid-cols-3">
          {list.map(([name, place, c, g1, g2, img]) => {
            const off = cat !== "all" && c !== cat;
            return (
              <article key={name} data-n={name} hidden={off && gone} className={`cd group ${seen[name] ? "in" : ""} ${off ? "off" : ""}`} style={{ "--g1": g1, "--g2": g2 }}>
                {img && <img src={img} alt={name} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />}
                <i className="absolute right-3 top-3 z-10 text-[.6rem] not-italic tracking-[.2em] opacity-70">{t.ph}</i>
                <h3 className="relative z-10 text-base uppercase tracking-[.2em]">{name}</h3>
                <small className="relative z-10 tracking-[.2em] opacity-80">{place}</small>
              </article>
            );
          })}
        </div>
        {home && (
          <Reveal className="mt-10 text-center">
            <Link href="/portfolio" className="border-b border-fg pb-1 text-xs uppercase tracking-[.25em] transition-colors hover:border-ac hover:text-ac">{t.va}</Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
