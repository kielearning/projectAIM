import "./globals.css";
import LangProvider from "../components/LangProvider";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Floating from "../components/Floating";

export const metadata = {
  title: "AIM Architect · Studio Arsitektur Manado",
  description: "Studio arsitektur untuk rumah, villa, dan ruang usaha.",
};
export const viewport = { width: "device-width", initialScale: 1 };

// Menerapkan tema & ukuran font tersimpan sebelum halaman tampil (mencegah kedip)
const init = `try{var r=document.documentElement,s=localStorage;r.dataset.theme=s.th||(matchMedia('(prefers-color-scheme: dark)').matches?'crimson':'forest');r.dataset.fs=s.fs||'0'}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: init }} /></head>
      <body>
        <LangProvider>
          <Header />
          {children}
          <Footer />
          <Floating />
        </LangProvider>
      </body>
    </html>
  );
}
