"use client";
import Reveal from "./Reveal";
import { useLang } from "./LangProvider";

export default function VisiMisi() {
  const { t } = useLang();
  return (
    <section className="px-5 py-20 md:px-12">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {/* Kartu gelap */}
        <Reveal className="rounded-xl bg-fg p-8 text-bg md:p-12">
          <p className="flex items-center gap-4 text-xs font-bold tracking-[.25em]">
            <span className="h-px w-8 bg-current opacity-60" />{t.visL}
          </p>
          <h2 className="mt-6 text-2xl font-medium leading-snug md:text-3xl">{t.visQ}</h2>
          <span className="my-6 block h-0.5 w-12 bg-current opacity-50" />
          <p className="leading-relaxed opacity-75">{t.visD}</p>
        </Reveal>

        {/* Kartu terang */}
        <Reveal className="rounded-xl border border-ln bg-bg p-8 md:p-12">
          <p className="flex items-center gap-4 text-xs font-bold tracking-[.25em]">
            <span className="h-0.5 w-8 bg-fg" />{t.misL}
          </p>
          <h2 className="mt-6 text-2xl font-medium leading-snug md:text-3xl">{t.misQ}</h2>
          <span className="my-6 block h-0.5 w-12 bg-fg" />
          <p className="leading-relaxed text-mu">{t.misD}</p>
        </Reveal>
      </div>
    </section>
  );
}