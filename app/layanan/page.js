"use client";
import PageHero from "../../components/PageHero";
import Section from "../../components/Section";
import Reveal from "../../components/Reveal";
import Cta from "../../components/Cta";
import { useLang } from "../../components/LangProvider";

const SUB = {
  id: "Dari desain arsitektur sampai konstruksi, semuanya dalam satu studio.",
  en: "From architectural design to construction, all in one studio.",
};

export default function Layanan() {
  const { t, lang } = useLang();
  return (
    <main>
      <PageHero title={t.n4} sub={SUB[lang]} />
      <Section>
        <Reveal className="mx-auto max-w-4xl border-t border-ln">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="border-b border-ln py-5 text-xl transition-all hover:pl-2 hover:text-ac">{t["s" + i]}</div>
          ))}
        </Reveal>
      </Section>
      <Cta />
    </main>
  );
}
