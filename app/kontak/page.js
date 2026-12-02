"use client";
import Link from "next/link";
import Reveal from "../../components/Reveal";
import { useLang } from "../../components/LangProvider";
import { INFO, WA, BTN } from "../../lib/data";

// Ikon media sosial. Ganti "#" dengan link akun klien.
const SOC = [
  ["Instagram", <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" /></>, "#"],
  ["Facebook", <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />, "#"],
  ["LinkedIn", <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v6M8 7.5v.01M12 17v-6m0 3a3 3 0 0 1 6 0v3" /></>, "#"],
  ["YouTube", <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10 9 5 3-5 3z" /></>, "#"],
  ["WhatsApp", <><path d="M3 21l1.6-4.8A9 9 0 1 1 8 19.4z" /><path d="M9 8c0 4 3 7 7 7l1-2-2-1-1 .8a5 5 0 0 1-2.6-2.6L12 9.3 11 7z" /></>, WA],
];
const lbl = "mb-1 block text-xs tracking-[.22em] text-mu";
const fld = "w-full border-b border-ln bg-transparent py-3 text-base outline-none transition-colors focus:border-ac";

export default function Kontak() {
  const { t } = useLang();

  // Form tanpa server: isian dirangkai jadi satu pesan, lalu WhatsApp dibuka
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      `${t.wh} ${f.get("nama")}.`,
      `${t.f2.toLowerCase()}: ${f.get("jenis")}`,
      `${t.f3.toLowerCase()}: ${f.get("lokasi")}`,
      f.get("cerita"),
    ].join("\n");
    window.open(`${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <main>
      <section className="hero hero-foto hero-kontak relative flex min-h-[55vh] flex-col justify-end overflow-hidden px-5 pb-14 pt-8 md:px-12">
        <p className="fx text-xs uppercase tracking-[.28em]"><Link href="/" className="hover:text-ac">{t.n1}</Link> / <span className="text-ac">{t.n5}</span></p>
        <h1 className="fx my-3 text-6xl font-medium uppercase tracking-wide md:text-8xl" style={{ animationDelay: ".15s" }}>{t.n5}</h1>
        <p className="fx max-w-[44ch] text-mu" style={{ animationDelay: ".3s" }}>{t.kh}</p>
      </section>

      <section className="grid gap-12 px-5 py-18 md:grid-cols-2 md:px-12">
        <Reveal>
          {[[t.k1, t.ad], [t.k2, INFO.phone], [t.k3, INFO.email], [t.k4, t.jk]].map(([l, v]) => (
            <div key={l} className="border-b border-ln py-5"><span className={lbl}>{l}</span><p className="text-xl">{v}</p></div>
          ))}
          <div className="pt-6">
            <span className={lbl}>{t.k5} <span className="ml-3 tracking-normal">{INFO.ig}</span></span>
            <div className="mt-4 flex gap-3">
              {SOC.map(([n, icon, href]) => (
                <a key={n} href={href} aria-label={n} target="_blank" rel="noopener" className="grid size-12 place-items-center rounded-full border border-ln transition hover:border-ac hover:text-ac">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="bg-b2 p-6 md:p-10">
          <h2 className="text-4xl font-medium">{t.fT}</h2>
          <p className="mb-8 mt-3 text-mu">{t.fD}</p>
          <form onSubmit={send} className="grid gap-6">
            <label><span className={lbl}>{t.f1}</span><input name="nama" required className={fld} /></label>
            <div className="grid gap-6 sm:grid-cols-2">
              <label><span className={lbl}>{t.f2}</span>
                <select name="jenis" className={fld}>{[1, 2, 3, 4].map((i) => <option key={i} className="bg-bg">{t["t" + i]}</option>)}</select>
              </label>
              <label><span className={lbl}>{t.f3}</span><input name="lokasi" className={fld} /></label>
            </div>
            <label><span className={lbl}>{t.f4}</span><textarea name="cerita" rows={5} className={fld} /></label>
            <button className={`${BTN} justify-self-start`}>{t.fb}</button>
          </form>
        </Reveal>
      </section>

      {/* Peta Google Maps (embed gratis, tanpa API key) + kartu lokasi */}
      <section className="relative">
        <iframe title="Map" loading="lazy" src={`https://maps.google.com/maps?q=${encodeURIComponent(INFO.q = "Arsitek IMB Manado")}&z=16&output=embed`} className="h-[460px] w-full border-0 grayscale" />
        <div className="border border-ln bg-bg p-8 md:absolute md:left-12 md:top-1/2 md:w-[26rem] md:-translate-y-1/2">
          <span className={lbl}>{t.mp}</span>
          <b className="block text-2xl tracking-[.3em]">AIM <small className="text-xs text-mu">{t.role}</small></b>
          <p className="mt-3 text-lg">{t.ad}</p>
          <p className="my-4 text-mu">{t.md}</p>
          <a href={`https://maps.app.goo.gl/fFSRtWsQSwJ849Bf7?api=1&query=${encodeURIComponent(INFO.q)}`} target="_blank" rel="noopener" className={BTN}>{t.mb}</a>
        </div>
      </section>
    </main>
  );
}
