"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { useLang } from "./LangProvider";
import { STATS } from "../lib/data";

// Angka menghitung naik dari 0 saat terlihat di layar
function Num({ n, s }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setV(n);
      let t0;
      const step = (t) => {
        t0 ??= t;
        const p = Math.min((t - t0) / 1400, 1);
        setV(Math.round(n * (1 - (1 - p) ** 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [n]);
  return <b ref={ref} className="block text-5xl font-light leading-none md:text-6xl">{v}{s}</b>;
}

// Jumlah kolom menyesuaikan otomatis dengan banyaknya data di STATS
export default function Stats() {
  const { lang } = useLang();
  return (
    <section className="px-5 py-16 md:px-12">
      <div className="mx-auto grid max-w-6xl gap-x-6 gap-y-12 text-center" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
        {STATS.map((x, i) => (
          <Reveal key={i}>
            <Num n={x.n} s={x.s} />
            <span className="mt-4 block px-2 text-xs tracking-[.25em] text-mu">{x[lang]}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
