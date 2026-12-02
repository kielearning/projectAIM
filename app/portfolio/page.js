"use client";
import PageHero from "../../components/PageHero";
import Portfolio from "../../components/Portfolio";
import Cta from "../../components/Cta";
import { useLang } from "../../components/LangProvider";

const SUB = {
  id: "Rumah, villa, dan ruang usaha yang telah kami rancang dan bangun.",
  en: "Homes, villas, and commercial spaces we have designed and built.",
};

export default function PortfolioPage() {
  const { t, lang } = useLang();
  return (
    <main>
      <PageHero title={t.n2} sub={SUB[lang]} foto="portfolio" />
      <Portfolio t={t} />
      <Cta />
    </main>
  );
}
