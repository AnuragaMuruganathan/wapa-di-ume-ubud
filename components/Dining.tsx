"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { links } from "@/lib/content";
import Img from "./Img";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Dining() {
  const root = useRef<HTMLElement>(null), table = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // The table turns with the scroll and can be spun by hand.
      const el = table.current!, img = el.querySelector("img")!;
      const spin = { a: 0, b: 0 };
      const set = gsap.quickSetter(img, "rotation", "deg");
      const apply = () => set(spin.a + spin.b);
      gsap.fromTo(spin, { a: -50 }, { a: 50, ease: "none", onUpdate: apply, scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 } });
      gsap.from(el, { scale: 0.7, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 65%", once: true } });
      let last: number | null = null, vel = 0;
      const angle = (e: PointerEvent) => { const r = el.getBoundingClientRect(); return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI; };
      const down = (e: PointerEvent) => { if (e.pointerType === "touch") return; last = angle(e); vel = 0; gsap.killTweensOf(spin, "b"); el.setPointerCapture(e.pointerId); };
      const move = (e: PointerEvent) => {
        if (last === null) return;
        const a = angle(e);
        vel = gsap.utils.wrap(-180, 180, a - last);
        last = a; spin.b += vel; apply();
      };
      const up = () => { if (last === null) return; last = null; gsap.to(spin, { b: spin.b + vel * 14, duration: 1.4, ease: "power3.out", onUpdate: apply }); };
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      return () => {
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
      };
    });
  }, { scope: root });
  return (
    <section id="dining" ref={root} className="dining" data-season="gold">
      <div className="venue venue-a">
        <h2 data-lines>Two kitchens, one view of the fields</h2>
        <div className="plot" data-plot=""><Img name="dine-wayan" alt="Timber dining hall of Mr. Wayan looking out to the valley" /></div>
        <div className="venue-text" data-rise>
          <h3>Mr. Wayan, Coffee &amp; Eatery</h3>
          <p>Refined casual dining with Balinese, Indonesian and Western dishes, surrounded by the smell of the paddies.</p>
          <a className="more" href={links.wayan} target="_blank" rel="noopener">Visit Mr. Wayan <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div className="table" ref={table}><Img name="dine-plates" alt="Balinese dishes and wine laid out on a table, seen from above" /></div>
      <div className="venue venue-b">
        <div className="venue-text" data-rise>
          <h3>Wapa’s Lounge</h3>
          <p>Traditional Balinese specialities and familiar Western dishes, with cocktails beside an infinity pool over the rainforest.</p>
          <a className="more" href={links.dining} target="_blank" rel="noopener">See All Dining <span aria-hidden="true">→</span></a>
        </div>
        <div className="plot plot-b" data-plot=""><Img name="dine-lounge" alt="Open-air lounge tables next to the pool" /></div>
      </div>
    </section>
  );
}
