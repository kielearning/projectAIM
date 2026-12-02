"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "./LangProvider";

// [alamat, kunci teks di lib/data.js]
const LINKS = [["/", "n1"], ["/portfolio", "n2"], ["/tentang", "n3"], ["/layanan", "n4"], ["/kontak", "n5"],["/legalitas", "n6"]];

export default function Header() {
  const { t, lang, change } = useLang();
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [dd, setDd] = useState(false);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; }, [menu]);

  return (
    <>
      <header className="sticky top-0 z-50 flex h-[68px] items-center justify-between border-b border-ln bg-bg px-5 md:px-12">
        <Link href="/" className="flex items-center gap-3">
          <svg viewBox="0 0 32 32" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 15 16 4l13 11M6 13v15h20V13M12 28V18h8v10" /></svg>
          <span>
            <b className="block text-lg leading-tight tracking-[.3em]">AIM</b>
            <small className="text-[.6rem] tracking-[.35em] text-mu">{t.role}</small>
          </span>
        </Link>

        {/* Menu mendatar: hanya tampil di layar lebar */}
        <nav className="hidden gap-9 md:flex">
          {LINKS.map(([href, k]) => (
            <Link key={k} href={href} className={`border-b-2 py-1 text-xs uppercase tracking-[.22em] transition-colors hover:text-ac ${path === href ? "border-ac" : "border-transparent"}`}>{t[k]}</Link>
          ))}
        </nav>

        <div className="relative flex items-center gap-4">
          <button onClick={() => setDd(!dd)} className="bg-ac px-3.5 py-2 text-sm font-bold tracking-widest text-on">{lang.toUpperCase()} ▾</button>
          <div className={`absolute right-12 top-full mt-2.5 min-w-36 border border-ln bg-bg transition duration-200 md:right-0 ${dd ? "visible opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
            {["id", "en"].map((l) => (
              <button key={l} onClick={() => { change(l); setDd(false); }} className="block w-full px-4 py-3 text-left hover:bg-b2">
                {l === "id" ? "Indonesia" : "English"}
              </button>
            ))}
          </div>
          <button onClick={() => setMenu(!menu)} aria-label="Menu" className="relative h-6 w-8 md:hidden">
            <i className={`absolute inset-x-0 h-0.5 bg-fg transition-all duration-300 ${menu ? "top-[11px] rotate-45" : "top-1.5"}`} />
            <i className={`absolute inset-x-0 h-0.5 bg-fg transition-all duration-300 ${menu ? "top-[11px] -rotate-45" : "top-4"}`} />
          </button>
        </div>
      </header>

      {/* Menu layar penuh (HP): item masuk satu per satu */}
      <nav className={`fixed inset-0 z-40 bg-bg px-6 pt-28 transition-all duration-500 md:hidden ${menu ? "visible opacity-100" : "invisible -translate-y-4 opacity-0"}`}>
        {LINKS.map(([href, k], i) => (
          <Link
            key={k}
            href={href}
            onClick={() => setMenu(false)}
            style={{ transitionDelay: menu ? `${150 + i * 70}ms` : "0ms" }}
            className={`block py-1.5 text-4xl uppercase tracking-widest transition-all duration-500 hover:text-ac ${menu ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"}`}
          >
            {t[k]}
          </Link>
        ))}
        <p className="mt-6 text-mu">{t.ad}</p>
      </nav>
    </>
  );
}
