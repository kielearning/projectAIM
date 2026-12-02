"use client";
import Link from "next/link";
import Reveal from "./Reveal";
import { useLang } from "./LangProvider";
import { BTN } from "../lib/data";

// Ajakan konsultasi di akhir halaman. Teksnya: cta1, cta2, cta3 di lib/data.js
export default function Cta() {
  const { t } = useLang();
  return (
    <section className="px-5 py-20 text-center md:px-12">
      <Reveal as="h2" className="text-3xl font-medium uppercase md:text-4xl">{t.cta1}</Reveal>
      <Reveal as="p" className="mx-auto mb-8 mt-4 max-w-2xl text-mu">{t.cta2}</Reveal>
      <Reveal><Link href="/kontak" className={BTN}>{t.cta3}</Link></Reveal>
    </section>
  );
}
