"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { D } from "../lib/data";

// Menyimpan bahasa terpilih supaya dipakai semua halaman: const { t, lang, change } = useLang()
const Ctx = createContext(null);
export const useLang = () => useContext(Ctx);

export default function LangProvider({ children }) {
  const [lang, setLang] = useState("id");
  const [fade, setFade] = useState(false);

  useEffect(() => { try { if (localStorage.getItem("lg") === "en") setLang("en"); } catch {} }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  // Ganti bahasa: teks memudar sebentar lalu berganti
  const change = (l) => {
    setFade(true);
    setTimeout(() => { setLang(l); setFade(false); try { localStorage.setItem("lg", l); } catch {} }, 200);
  };

  return (
    <Ctx.Provider value={{ lang, t: D[lang], change }}>
      <div className={`transition-opacity duration-200 ${fade ? "opacity-0" : ""}`}>{children}</div>
    </Ctx.Provider>
  );
}
