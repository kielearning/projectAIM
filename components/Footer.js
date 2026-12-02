"use client";
import Link from "next/link";
import { useLang } from "./LangProvider";
import Social from "./Social";
import { INFO, WA } from "../lib/data";

export default function Footer() {
  const { t } = useLang();
  // Tiap kolom: [judul, [[teks, alamat], ...]]
  const cols = [
    [t.fp, [[t.n1, "/"], [t.n3, "/tentang"], [t.n2, "/portfolio"], [t.n5, "/kontak"] ]],
    [t.fl, [[t.s1, "/layanan"], [t.s2, "/layanan"], [t.s3, "/layanan"], [t.s4, "/layanan"]]],
    [t.fk, [[INFO.email, "mailto:" + INFO.email], ["WhatsApp", WA], ["Instagram", "/kontak"]]],
  ];
  return (
    <footer className="border-t border-ln px-5 pb-28 pt-14 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <b className="block text-2xl tracking-[.3em]">AIM</b>
            <small className="text-xs tracking-[.35em] text-mu">{t.role}</small>
            <p className="mt-4 max-w-xs text-mu">{t.ftT}</p>
          </div>
          {cols.map(([h, links]) => (
            <div key={h}>
              <h4 className="mb-4 text-xs font-bold tracking-[.25em]">{h}</h4>
              {links.map(([n, href]) => <Link key={n} href={href} className="block py-1.5 text-mu transition hover:text-ac">{n}</Link>)}
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-ln pt-6 text-sm text-mu md:flex-row md:items-center md:justify-between">
          <p>{t.ft}</p>
          <Social />
        </div>
      </div>
    </footer>
  );
}
