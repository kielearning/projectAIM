"use client";
import { useLang } from "../components/LangProvider";
import HeroSlider from "../components/HeroSlider";
import Stats from "../components/Stats";
import Portfolio from "../components/Portfolio";
import Principal from "../components/Principal";
import Cta from "../components/Cta";

// BERANDA. Isinya hanyalah susunan bagian dari atas ke bawah.
// Tambah, hapus, atau tukar urutan baris di bawah. Untuk bagian baru, pakai <Section> (lihat components/Section.js).
export default function Page() {
  const { t } = useLang();
  return (
    <main>
      <HeroSlider />
      <Stats />
      <Portfolio t={t} home />
      <Principal />
      <Cta />
    </main>
  );
}
