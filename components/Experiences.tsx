"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experiences } from "@/lib/content";
import Img from "./Img";

gsap.registerPlugin(ScrollTrigger);

/** On wide screens the page scroll walks you sideways through the cards; on touch it is a plain swipe row. */
export default function Experiences() {
  const root = useRef<HTMLElement>(null), track = useRef<HTMLDivElement>(null), view = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1000px) and (prefers-reduced-motion: no-preference)", () => {
      const s = root.current!, t = track.current!, v = view.current!;
      const dist = () => Math.max(0, t.scrollWidth - v.clientWidth);
      const measure = () => s.style.setProperty("--travel", `${dist()}px`);
      measure();
      ScrollTrigger.addEventListener("refreshInit", measure);
      const cards = gsap.utils.toArray<HTMLElement>(".exp", t);
      const swing = cards.map((c) => gsap.quickTo(c, "rotationY", { duration: 0.5, ease: "power2.out" }));
      const turn = (deg: number) => swing.forEach((f) => f(deg));
      const walk = gsap.to(t, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: s, start: "top 72px", end: () => `+=${dist()}`, scrub: 0.5, invalidateOnRefresh: true, onUpdate: (st) => turn(gsap.utils.clamp(-10, 10, st.getVelocity() / -240)) },
      });
      const settle = () => turn(0);
      ScrollTrigger.addEventListener("scrollEnd", settle);
      cards.forEach((c) => gsap.fromTo(c.querySelector("img"), { xPercent: -5 }, { xPercent: 5, ease: "none", scrollTrigger: { trigger: c, containerAnimation: walk, start: "left right", end: "right left", scrub: true } }));
      const focus = (e: FocusEvent) => {
        const c = e.target as HTMLElement;
        if (!c.matches(".exp:focus-visible")) return;
        v.scrollLeft = 0;
        scrollTo({ top: s.getBoundingClientRect().top + scrollY - 72 + Math.min(dist(), Math.max(0, c.offsetLeft - 80)) });
      };
      t.addEventListener("focusin", focus);
      ScrollTrigger.refresh();
      return () => {
        ScrollTrigger.removeEventListener("refreshInit", measure);
        ScrollTrigger.removeEventListener("scrollEnd", settle);
        t.removeEventListener("focusin", focus);
        s.style.removeProperty("--travel");
      };
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="experiences" ref={root} className="experiences" data-season="shoot">
      <div className="exp-stick">
        <div className="exp-head">
          <h2 data-lines>Learn the field with your hands</h2>
          <p data-rise>Walk it, cook from it, weave beside it. Six ways to spend a day in the Ubud countryside.</p>
        </div>
        <div className="exp-view" ref={view}>
          <div className="exp-track" ref={track}>
            {experiences.map((x, i) => (
              <a key={x.name} className={`exp exp-${i % 3}`} href={x.href} target="_blank" rel="noopener">
                <span className={i % 2 ? "plot plot-b" : "plot"}><Img name={x.img} alt={x.alt} /></span>
                <h3>{x.name}</h3>
                <p>{x.text}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
