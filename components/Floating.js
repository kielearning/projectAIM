"use client";
import { useEffect, useState } from "react";
import { THEMES, WA } from "../lib/data";
import { useLang } from "./LangProvider";

const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const B = "fixed z-[45] grid place-items-center rounded-full transition active:scale-90";
const panel = (o) => `fixed bottom-24 left-4 right-4 z-[46] max-w-sm border border-ln bg-bg shadow-2xl transition duration-300 ${o ? "visible opacity-100" : "invisible translate-y-3 opacity-0"}`;

export default function Floating() {
  const { t } = useLang();
  const [p, setP] = useState(null); // panel terbuka: "f" (font) atau "t" (tema)
  const [th, setTh] = useState("crimson");
  const [fs, setFs] = useState("0");
  const [top, setTop] = useState(false);

  useEffect(() => {
    const r = document.documentElement;
    const onScroll = () => setTop(scrollY > 400);
    setTh(r.dataset.theme); setFs(r.dataset.fs || "0"); onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const pickTheme = (k) => {
    const r = document.documentElement;
    r.classList.add("tt"); setTimeout(() => r.classList.remove("tt"), 700);
    r.dataset.theme = k; save("th", k); setTh(k);
  };
  const pickFs = (n) => { document.documentElement.dataset.fs = n; save("fs", n); setFs(n); };

  return (
    <>
      {p && <div className="fixed inset-0 z-40" onClick={() => setP(null)} />}
      <button aria-label="Font size" onClick={() => setP(p === "f" ? null : "f")} className={`${B} bottom-4 left-4 size-14 border border-ln bg-bg font-bold`}>Aa</button>
      <button aria-label="Theme" onClick={() => setP(p === "t" ? null : "t")} className={`${B} bottom-4 left-20 size-14 border border-ln bg-bg`}>
        <span className="size-6 rounded-full border-2 border-fg" style={{ background: "conic-gradient(var(--ac) 0 25%, var(--b2) 0 100%)" }} />
      </button>
      <a href={WA} target="_blank" rel="noopener" aria-label="WhatsApp" className={`${B} bottom-4 right-4 size-14 grid-flow-col gap-2 bg-ac font-semibold text-on md:w-auto md:px-6`}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21l1.6-4.8A9 9 0 1 1 8 19.4z" /><path d="M9 8c0 4 3 7 7 7l1-2-2-1-1 .8a5 5 0 0 1-2.6-2.6L12 9.3 11 7z" /></svg>
        <span className="hidden md:inline">Chat WhatsApp</span>
      </a>
      <button aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })} className={`${B} bottom-24 right-5 size-12 bg-ac text-on ${top ? "" : "pointer-events-none opacity-0"}`}>↑</button>

      <div className={panel(p === "f")}>
        <h4 className="border-b border-ln p-4 text-xs tracking-[.3em]">{t.fz}</h4>
        <div className="flex gap-2 p-4">
          {["0", "1", "2"].map((n, i) => (
            <button key={n} onClick={() => pickFs(n)} style={{ fontSize: `${1 + i * 0.15}em` }} className={`flex-1 border border-ln p-3 transition ${fs === n ? "bg-ac text-on" : ""}`}>A</button>
          ))}
        </div>
      </div>

      <div className={panel(p === "t")}>
        <h4 className="border-b border-ln p-4 text-xs tracking-[.3em]">{t.tm}</h4>
        {THEMES.map(([k, name, desc, colors]) => (
          <button key={k} onClick={() => pickTheme(k)} className={`flex w-full items-center gap-4 px-4 py-3.5 text-left transition hover:bg-b2 ${th === k ? "bg-b2" : ""}`}>
            <span className={`size-5 flex-none rounded-full border-2 ${th === k ? "border-[6px] border-ac" : "border-mu"}`} />
            <span className="flex flex-none">{colors.map((c) => <span key={c} className="block h-9 w-4" style={{ background: c }} />)}</span>
            <span><b className="block">{name}</b><span className="text-sm text-mu">{desc}</span></span>
          </button>
        ))}
      </div>
    </>
  );
}
