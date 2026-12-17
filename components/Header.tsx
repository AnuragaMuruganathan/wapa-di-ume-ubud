"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    const wide = matchMedia("(min-width: 1080px)"), close = () => setOpen(false);
    addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => { removeEventListener("keydown", key); wide.removeEventListener("change", close); };
  }, [open]);
  const close = () => setOpen(false);
  return (
    <header className="header">
      <a href="#home" className="brand" aria-label="Wapa di Ume Ubud, back to top" onClick={close}>
        <Image src="/brand/logo.png" alt="Wapa di Ume" width={367} height={84} priority />
      </a>
      <button ref={btn} className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><i /><i /></button>
      <nav id="menu" className={open ? "nav is-open" : "nav"} aria-label="Main">
        {nav.map(([id, label]) => <a key={id} href={`#${id}`} data-nav={id} onClick={close}><span>{label}</span></a>)}
      </nav>
      <a href="#home" className="btn btn-small reserve" data-book="" onClick={close}>Reserve</a>
    </header>
  );
}
