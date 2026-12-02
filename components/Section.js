"use client";
import Reveal from "./Reveal";

// Pembungkus satu bagian halaman. Pakai untuk menambah bagian apa pun:
// <Section title="Penghargaan" sub="Pencapaian studio kami" alt> ...isi bebas... </Section>
// alt = latar warna berbeda. title dan sub boleh dikosongkan.
export default function Section({ id, title, sub, alt, children }) {
  return (
    <section id={id} className={`px-5 py-18 md:px-12 ${alt ? "bg-b2" : ""}`}>
      <div className="mx-auto max-w-6xl">
        {title && <Reveal as="h2" className="mb-3 text-center text-4xl font-medium uppercase md:text-5xl">{title}</Reveal>}
        {sub && <Reveal as="p" className="mx-auto mb-10 max-w-2xl text-center text-mu">{sub}</Reveal>}
        {children}
      </div>
    </section>
  );
}
