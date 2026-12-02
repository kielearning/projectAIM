// Ikon media sosial di footer. Ganti "#" dengan link akun klien.
const SOC = [
  ["Instagram", <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" /></>, "#"],
  ["Facebook", <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />, "#"],
  ["LinkedIn", <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v6M8 7.5v.01M12 17v-6m0 3a3 3 0 0 1 6 0v3" /></>, "#"],
];

export default function Social() {
  return (
    <div className="flex gap-5">
      {SOC.map(([n, icon, href]) => (
        <a key={n} href={href} aria-label={n} target="_blank" rel="noopener" className="text-mu transition hover:text-ac">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
        </a>
      ))}
    </div>
  );
}
