"use client";
import { useEffect, useRef, useState } from "react";

// Membungkus elemen agar muncul halus saat digulir ke layar
export default function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`rv ${on ? "in" : ""} ${className}`} {...rest}>{children}</Tag>;
}
