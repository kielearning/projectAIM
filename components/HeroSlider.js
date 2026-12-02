"use client";
import { useEffect, useState } from "react";
import { useLang } from "./LangProvider";
import { PROJECTS } from "../lib/data";

const CAT = { villa: "t1", residential: "t2", commercial: "t3", interior: "t4" };
const DELAY = 5000; // jeda antar foto, dalam milidetik

export default function HeroSlider() {
  const { t } = useLang();
  const [i, setI] = useState(0); // nomor foto yang tampil
  const n = PROJECTS.length;
  const go = (k) => setI((k + n) % n);

  // Pindah otomatis. Timer dihitung ulang setiap kali foto berganti, termasuk saat panah diklik.
  useEffect(() => {
    const id = setTimeout(() => setI((x) => (x + 1) % n), DELAY);
    return () => clearTimeout(id);
  }, [i, n]);

  const [name, place, cat] = PROJECTS[i];

  return (
    <section className="relative h-[calc(100svh_-_68px)] min-h-[520px] overflow-hidden bg-b2 text-white">
      {PROJECTS.map(([title, , , g1, g2, img], k) => (
        <div
          key={title}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ${k === i ? "opacity-100" : "opacity-0"}`}
          style={{ background: `linear-gradient(150deg, ${g1}, ${g2})` }}
        >
          {img && <img src={img} alt={title} className={`size-full object-cover transition-transform duration-[7000ms] ease-out ${k === i ? "scale-110" : "scale-100"}`} />}
        </div>
      ))}

      {/* Lapisan gelap tipis supaya tulisan putih mudah dibaca */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,.7), rgba(0,0,0,.1) 55%, rgba(0,0,0,.3))" }} />

      <div key={i} className="fx absolute bottom-24 left-5 right-5 md:left-12">
        <h1 className="text-4xl font-medium uppercase tracking-wide md:text-7xl">{name}</h1>
        <p className="mt-3 text-xs uppercase tracking-[.25em] md:text-sm">{place} | {t[CAT[cat]]}</p>
        <div className="mt-6 flex items-center gap-5">
          <div className="flex">
            <button onClick={() => go(i - 1)} aria-label="Prev" className="size-11 border border-white/60 transition hover:bg-white/20">‹</button>
            <button onClick={() => go(i + 1)} aria-label="Next" className="size-11 border border-l-0 border-white/60 transition hover:bg-white/20">›</button>
          </div>
          <div className="flex gap-2">
            {PROJECTS.map(([title], k) => (
              <button key={title} onClick={() => go(k)} aria-label={title} className="py-3">
                <span className={`block h-0.5 transition-all duration-500 ${k === i ? "w-12 bg-white" : "w-6 bg-white/40"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
