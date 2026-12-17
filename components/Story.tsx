"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Bunds from "./Bunds";
import Img from "./Img";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Plots share corners like real paddies do, then pull in slightly so a path shows between them.
const V: Record<string, [number, number]> = {
  a: [0.5, 1], b: [34, 0], c: [67, 1.5], d: [99.5, 0.5], e: [0, 43], f: [30, 37], g: [63, 45], h: [100, 36],
  i: [0.8, 99], j: [41, 100], k: [72, 98.6], l: [99.4, 99.6], m: [47, 68],
};
const CELLS = ["abfe", "bcgf", "cdhg", "efmji", "fgm", "gkjm", "ghlk"].map((s) => s.split("").map((k) => V[k]));
const centre = (c: [number, number][]) => [c.reduce((s, p) => s + p[0], 0) / c.length, c.reduce((s, p) => s + p[1], 0) / c.length];
const shape = (c: [number, number][]) => {
  const [x, y] = centre(c);
  const pts = c.map(([a, b]) => {
    const l = Math.hypot(x - a, y - b) || 1;
    return `${(a + ((x - a) / l) * 0.9).toFixed(2)}% ${(b + ((y - b) / l) * 1.1).toFixed(2)}%`;
  });
  return { clipPath: `polygon(${pts.join(",")})`, transformOrigin: `${x.toFixed(1)}% ${y.toFixed(1)}%` };
};
const FROM = [[-40, -60, -9], [10, -90, 6], [70, -50, 10], [-70, 50, 8], [0, 20, -14], [20, 90, -6], [80, 60, 9]];

export default function Story() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".cell").forEach((c, i) => {
        gsap.fromTo(c, { x: FROM[i][0], y: FROM[i][1], rotate: FROM[i][2], scale: 0.86, autoAlpha: 0.2 }, { x: 0, y: 0, rotate: 0, scale: 1, autoAlpha: 1, ease: "power2.out", scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 12%", scrub: 0.7 } });
      });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((n) => {
        const o = { v: 0 };
        gsap.to(o, { v: Number(n.dataset.count), duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: root.current, start: "top 50%", once: true }, onUpdate: () => { n.textContent = String(Math.round(o.v)); } });
      });
    });
  }, { scope: root });
  return (
    <section id="story" ref={root} className="story" data-season="mist">
      <Bunds seed={1} className="bunds-right" />
      <div className="cells" role="img" aria-label="Aerial view of the resort’s villas beside its rice fields">
        {CELLS.map((c, i) => <div key={i} className="cell" style={{ transformOrigin: shape(c).transformOrigin }}><div className="cell-in" style={shape(c)}><Img name="aerial" alt="" /></div></div>)}
      </div>
      <div className="story-copy">
        <h2 data-lines>A hideaway laid out around its paddies</h2>
        <p data-rise>Villas and suites line the edge of the fields, away from the hustle and bustle of Bali and truly at one with nature. Between them: swaying palms, garden paths and the tranquil sound of the flowing river.</p>
        <dl className="facts" data-rise="kids">
          <div><dt>minutes to Ubud Centre</dt><dd data-count="5">5</dd></div>
          <div><dt>years of welcome in 2026</dt><dd data-count="31">31</dd></div>
          <div><dt>kinds of room and villa</dt><dd data-count="7">7</dd></div>
        </dl>
        <a className="btn btn-ghost" data-rise href="#stay">See Rooms &amp; Villas</a>
      </div>
    </section>
  );
}
