"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { links, offers } from "@/lib/content";
import Img from "./Img";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Offers() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Panels swing open one after another, like the timber doors of the villas.
      gsap.from(".offer", { rotationY: -78, autoAlpha: 0, transformOrigin: "0% 50%", duration: 1.2, ease: "power3.out", stagger: 0.12, clearProps: "transform", scrollTrigger: { trigger: root.current, start: "top 55%", once: true } });
    });
    mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
      const off = gsap.utils.toArray<HTMLElement>(".offer").map((card) => {
        const el = card.querySelector(".offer-in");
        const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" }), ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 13);
          rx(((e.clientY - r.top) / r.height - 0.5) * -9);
        };
        const out = () => { rx(0); ry(0); };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", out);
        return () => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", out); };
      });
      return () => off.forEach((f) => f());
    });
  }, { scope: root });
  return (
    <section id="offers" ref={root} className="offers" data-season="gold">
      <div className="offers-head">
        <h2 data-lines>Reasons to come sooner, or stay longer</h2>
        <a className="btn" data-rise href={links.offers} target="_blank" rel="noopener">See All Offers</a>
      </div>
      <div className="offer-row">
        {offers.map((o) => (
          <a key={o.name} className="offer" href={o.href} target="_blank" rel="noopener">
            <span className="offer-in">
              <span className="offer-pic"><Img name={o.img} alt={o.alt} /></span>
              <span className="offer-text"><b>{o.name}</b><span>{o.text}</span></span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
