"use client"; // wajib kalau memakai useLang()
import Reveal from "../../components/Reveal";
import Cta from "../../components/Cta";
import { useLang } from "../../components/LangProvider";

export default function BlogPage() {
  const { t } = useLang();
  return (
    <main>
      <section className="px-5 py-20 md:px-12">
        <Reveal as="h1" className="text-4xl font-medium uppercase">
          
        </Reveal>
        <Reveal as="p" className="mt-4 text-mu">
          Konten halaman blog di sini.
        </Reveal>
      </section>
      <Cta />
    </main>
  );
}