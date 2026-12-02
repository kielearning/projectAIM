"use client";
import Reveal from "../../components/Reveal";
import Cta from "../../components/Cta";
import { useLang } from "../../components/LangProvider";
import VisiMisi from "../../components/VisiMisi";

// Teks halaman Tentang (Indonesia & Inggris). Ganti semua teks contoh dengan milik klien.
// Untuk menghapus co-founder, hapus satu blok { role: ... } di dalam "people".
const C = {
  id: {
    tag: "KONSEP KAMI",
    h: "Perjalanan dalam Setiap Desain",
    p: [
      "Setiap proyek mengikuti proses desain yang utuh, mulai dari analisis lahan sampai pengawasan konstruksi.",
      "Pendekatan studio memperlakukan tiap proyek sebagai perjalanan arsitektur penuh: perencanaan, desain skematik, pengembangan desain, dokumen konstruksi, dan pengawasan di lapangan.",
      "(Isi sejarah singkat studio: tahun berdiri, kota kantor, dan wilayah proyek.)",
    ],
    lead: "KEPEMIMPINAN",
    lh: "Pendiri & Co-Pendiri",
    people: [
      { role: "PENDIRI", name: "(Nama Pendiri)", title: "Direktur Utama & Arsitek Utama", bio: ["(Isi latar belakang pendidikan dan pengalaman pendiri.)", "(Isi filosofi arsitektur yang memandu setiap karya studio.)"] },
      { role: "CO-PENDIRI", name: "(Nama Co-Pendiri)", title: "Direktur Operasional & Managing Director", bio: ["(Isi peran co-pendiri dan keahliannya di studio.)"] },
    ],
  },
  en: {
    tag: "OUR CONCEPT",
    h: "A Journey in Every Design",
    p: [
      "Each project follows a complete design process, from site analysis through construction administration.",
      "The firm’s approach treats each project as a full architectural journey, covering programming, schematic design, design development, construction documentation, and site supervision.",
      "(Fill in a short studio history: year founded, office cities, and project regions.)",
    ],
    lead: "LEADERSHIP",
    lh: "Our Founder & Co-Founder",
    people: [
      { role: "FOUNDER", name: "(Founder Name)", title: "Chief Executive Officer & Principal Architect", bio: ["(Fill in the founder’s education and experience.)", "(Fill in the architectural philosophy that guides the studio’s work.)"] },
      { role: "CO-FOUNDER", name: "(Co-Founder Name)", title: "Chief Operating Officer & Managing Director", bio: ["(Fill in the co-founder’s role and expertise.)"] },
    ], 
  },
};

export default function Tentang() {
  const { lang } = useLang();
  const c = C[lang];
  const tag = "flex items-center gap-4 text-xs font-bold uppercase tracking-[.3em]";

  return (
    <main>
      {/* Bagian 1: Konsep. Foto: public/images/konsep.jpg */}
      <section className="px-5 py-18 md:px-12">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <Reveal as="p" className={tag}><span className="h-px w-8 bg-fg" />{c.tag}</Reveal>
            <Reveal as="h1" className="my-5 text-4xl font-medium uppercase md:text-5xl">{c.h}</Reveal>
            <Reveal className="mb-8 h-0.5 w-12 bg-fg" />
            {c.p.map((x, i) => <Reveal as="p" key={i} className="mb-4 text-justify leading-8 text-mu">{x}</Reveal>)}
          </div>
          <Reveal>
            {/* Hapus kata "grayscale" kalau ingin foto berwarna */}
            <img src="/images/konsep.jpeg" alt={c.h} className="aspect-[4/3] w-full object-cover grayscale" />
          </Reveal>
        </div>
      </section>
      <VisiMisi />

      {/* Bagian 2: Pendiri. Foto: public/images/pendiri.jpg */}
      <section className="bg-b2 px-5 py-18 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal as="p" className={tag}><span className="h-px w-8 bg-fg" />{c.lead}</Reveal>
          <Reveal as="h2" className="my-5 text-4xl font-medium uppercase md:text-5xl">{c.lh}</Reveal>
          <div className="mt-12 grid gap-12 md:grid-cols-[5fr_6fr]">
            <Reveal>
              <img src="/images/pendiri.jpg" alt={c.lh} className="aspect-[4/5] w-full object-cover grayscale" />
            </Reveal>
            <div>
              {c.people.map((p, i) => (
                <Reveal key={i} className={i ? "mt-10 border-t border-ln pt-10" : ""}>
                  <p className="text-xs font-bold uppercase tracking-[.3em]">{p.role}</p>
                  <h3 className="mb-1 mt-4 text-3xl">{p.name}</h3>
                  <p className="mb-6 font-semibold">{p.title}</p>
                  {p.bio.map((b, j) => <p key={j} className="mb-4 text-justify leading-8 text-mu">{b}</p>)}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      

      <Cta />
    </main>
  );
}
