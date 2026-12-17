"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { links } from "@/lib/content";

// Traced over the resort's own map; the viewBox matches its 1200 x 1022 export.
const routes = [
  { name: "From the Airport", meta: "44 km, about 1.5 hours", text: "The resort can arrange comfortable transport from I Gusti Ngurah Rai International Airport.", d: "M242 775 L262 785 L283 768 L290 728 L307 692 L331 655 L340 614 L360 606 L412 605 L427 588 L435 565 L435 540 L450 528 L477 515 L483 500 L479 480 L473 464 L459 425 L454 400 L448 365 L441 325" },
  { name: "From Denpasar", meta: "Through the capital", text: "Stop at the Bajra Sandhi monument on your way up to Ubud.", d: "M340 610 L360 606 L412 605 L427 588 L435 565 L435 540 L450 528 L477 515 L483 500 L479 480 L473 464 L459 425 L454 400 L448 365 L441 325" },
  { name: "From Sidemen", meta: "About an hour", text: "Home of our sister resort, with a 360° hillside panorama beneath Mount Agung.", d: "M875 169 L880 195 L881 220 L875 255 L849 306 L846 398 L810 408 L785 400 L757 377 L722 370 L680 376 L640 396 L561 400 L545 435 L517 456 L475 462 L459 425 L454 400 L448 365 L441 325" },
];

export default function Contact() {
  const [on, setOn] = useState(0);
  const path = useRef<SVGPathElement>(null), dot = useRef<SVGCircleElement>(null);
  useEffect(() => {
    const p = path.current!, c = dot.current!, len = p.getTotalLength(), s = { t: 0 };
    const put = (t: number) => {
      const q = p.getPointAtLength(len * t);
      c.setAttribute("cx", String(q.x));
      c.setAttribute("cy", String(q.y));
      p.style.strokeDashoffset = String(len * (1 - t));
    };
    p.style.strokeDasharray = String(len);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { put(1); return; }
    put(0);
    const tw = gsap.to(s, { t: 1, duration: 2.1, ease: "power2.inOut", paused: true, onUpdate: () => put(s.t) });
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tw.play(); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(p.ownerSVGElement!);
    return () => { tw.kill(); io.disconnect(); };
  }, [on]);
  return (
    <section id="contact" className="contact" data-season="mist">
      <div className="contact-main">
        <div className="contact-copy">
          <h2 data-lines>Find your way to the field</h2>
          <div className="routes" data-rise="kids" role="group" aria-label="Routes to the resort">
            {routes.map((r, i) => (
              <button key={r.name} aria-pressed={i === on} className={i === on ? "route is-on" : "route"} onClick={() => setOn(i)}>
                <b>{r.name}</b><span>{r.meta}</span><em><small>{r.text}</small></em>
              </button>
            ))}
          </div>
          <address data-rise>
            <p>Jl. Suweta Banjar Bentuyung, Ubud, Gianyar, Bali 80571</p>
            <p className="reach"><a href="tel:+62361973178">+62&nbsp;361&nbsp;973&nbsp;178</a><a href="mailto:reservation@wapadiume.com">reservation@wapadiume.com</a></p>
          </address>
          <div className="contact-cta" data-rise><a className="btn" href={links.directions} target="_blank" rel="noopener">Get Directions</a><a className="btn btn-ghost" data-book="" href="#home">Check Availability</a></div>
        </div>
        <div className="map">
          <Image src="/img/map.webp" width={1200} height={1022} alt="Map of south Bali showing the resort just north of Ubud" loading="lazy" />
          <svg viewBox="0 0 1200 1022" aria-hidden="true"><path ref={path} d={routes[on].d} /><circle ref={dot} r="13" /></svg>
        </div>
      </div>
      <footer className="footer">
        <p>© 2026 Wapa di Ume Ubud</p>
        <nav aria-label="Wapa di Ume Collection">
          <a href={links.sidemen} target="_blank" rel="noopener">Wapa di Ume Sidemen</a>
          <a href="https://mrwayan.com/" target="_blank" rel="noopener">Mr. Wayan</a>
          <a href="https://sleepinggajah.com/" target="_blank" rel="noopener">Sleeping Gajah</a>
          <a href={links.spa} target="_blank" rel="noopener">Ume Spa</a>
          <a href="https://kaphaspa.com/" target="_blank" rel="noopener">Kapha Spa</a>
        </nav>
        <nav aria-label="Social media">
          <a href="https://www.instagram.com/wapadiumeubud/" target="_blank" rel="noopener">Instagram</a>
          <a href="https://www.facebook.com/wapadiumeubud" target="_blank" rel="noopener">Facebook</a>
          <a href="https://www.youtube.com/channel/UCwpbF3GIwdgp5LKjFyeAGQQ" target="_blank" rel="noopener">YouTube</a>
          <a href={links.gallery} target="_blank" rel="noopener">Gallery</a>
        </nav>
      </footer>
    </section>
  );
}
