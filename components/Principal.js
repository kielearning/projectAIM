"use client";
import Reveal from "./Reveal";
import { useLang } from "./LangProvider";

// Profil prinsipal: foto di kiri, teks di kanan. Teks ada di lib/data.js (pl, pn, pb, pb2, pb3, pq1, pq2).
export default function Principal() {
  const { t } = useLang();
  return (
    <section className="bg-b2 px-5 py-18 md:px-12">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_1.6fr]">
        <Reveal className="mx-auto w-full max-w-xs">
          {/* Hapus kata "grayscale" kalau ingin foto berwarna */}
          <img src="/images/prinsipal.png" alt={t.pn} className="w-full object-contain grayscale" />
        </Reveal>
        <div>
          <Reveal as="span" className="block text-xs font-bold uppercase tracking-[.3em]">{t.pl}</Reveal>
          <Reveal as="h2" className="my-3 text-3xl font-medium md:text-4xl">{t.pn}</Reveal>
          <Reveal as="p" className="mb-4 leading-8 text-mu">{t.pb}</Reveal>
          <Reveal as="p" className="mb-4 leading-8 text-mu">{t.pb2}</Reveal>
          <Reveal as="p" className="leading-8 text-mu">{t.pb3}</Reveal>
        </div>
      </div>
      <Reveal className="mx-auto mt-14 max-w-5xl">
        <div className="mb-6 h-px w-12 bg-mu" />
        <p className="text-mu">{t.pq1}</p>
        <p className="mt-6 text-2xl italic md:text-3xl">{t.pq2}</p>
      </Reveal>
    </section>
  );
}
