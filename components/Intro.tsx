"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Img from "./Img";

// Where the original logo file splits (367 x 84): the gold square, then each letter of the name.
const W = 367, H = 84, CUTS = [94, 140.5, 168, 192.5, 224, 253.5, 270, 300, 341, 367];
const MARK = { x: 3, y: 0, w: 82, h: 82 };
// The same hand-cut outline as --cut-a, so the square ends as exactly the hero's picture frame.
const CUT = [[0.5, 1.2], [26, 0], [52, 0.9], [77, 0.1], [99.3, 1], [100, 33], [99.2, 64], [99.8, 99.2], [71, 100], [43, 99.1], [15, 99.9], [0.2, 98.8], [0.9, 62], [0, 31]];

type Box = { x: number; y: number; w: number; h: number };
const at = (b: Box, [px, py]: number[]) => [b.x + (b.w * px) / 100, b.y + (b.h * py) / 100];

/** Paddy walls around the logo: squarish rings that loosen as they spread, like terraces around a plot. */
const ring = (cx: number, cy: number, rx: number, ry: number, n: number) => {
  const pts = Array.from({ length: 73 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), wave = 1 + (Math.sin(a * 3 + n * 0.5) * 0.02 + Math.sin(a * 5 - n * 0.8) * 0.012) * Math.min(n + 1, 5);
    const sq = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), 0.58);
    return `${(cx + sq(c) * rx * wave).toFixed(1)} ${(cy + sq(s) * ry * wave).toFixed(1)}`;
  });
  return `M${pts.join("L")}Z`;
};
const WIDE = Array.from({ length: 9 }, (_, n) => ring(800, 450, 270 + n * 78, 118 + n * 54, n));
const TALL = Array.from({ length: 11 }, (_, n) => ring(390, 844, 310 + n * 36, 130 + n * 84, n));

export default function Intro() {
  const root = useRef<HTMLDivElement>(null), logo = useRef<HTMLDivElement>(null), plot = useRef<HTMLDivElement>(null), photo = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    let over = false, leaving = false, tl: gsap.core.Timeline | null = null;
    const done = () => {
      if (over) return;
      over = true;
      free();
      if (html.dataset.intro) html.dataset.intro = "done";
      dispatchEvent(new Event("intro:done"));
      setGone(true);
    };

    const leave = (speed = 1) => {
      if (leaving) { if (speed > 1) tl?.timeScale(speed); return; }
      leaving = true;
      const l = logo.current!, brand = document.querySelector(".brand img"), field = document.querySelector(".field");
      if (!brand || !field || scrollY > 4) { html.dataset.intro = "out"; tl = gsap.timeline({ onComplete: done }).to(root.current, { autoAlpha: 0, duration: 0.4 }); return; }
      const a = l.getBoundingClientRect(), b = brand.getBoundingClientRect(), f = field.getBoundingClientRect(), k = a.width / W;
      const from: Box = { x: a.left + MARK.x * k, y: a.top + MARK.y * k, w: MARK.w * k, h: MARK.h * k }, to: Box = { x: f.left, y: f.top, w: f.width, h: f.height };
      const ease = gsap.parseEase("power3.inOut"), s = { t: 0 };
      // Each corner sets off a moment after the last, so the square unfolds instead of simply scaling.
      const draw = () => {
        const pts = CUT.map((c, i) => {
          const lag = (Math.abs(i - 7) / 7) * 0.16, t = ease(gsap.utils.clamp(0, 1, (s.t - lag) / 0.84)), p = at(from, c), q = at(to, c);
          return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
        });
        plot.current!.style.clipPath = `polygon(${pts.map((p) => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(",")})`;
        // The photograph always fills the shape it is in, and ends at the hero's own crop.
        const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x = Math.min(...xs), y = Math.min(...ys);
        const w = Math.max(...xs) - x, h = Math.max(...ys) - y, z = Math.max(w / f.width, h / f.height);
        photo.current!.style.transform = `translate(${(x + (w - f.width * z) / 2).toFixed(1)}px, ${(y + (h - f.height * z) / 2).toFixed(1)}px) scale(${z.toFixed(4)})`;
      };
      Object.assign(photo.current!.style, { width: `${f.width}px`, height: `${f.height}px` });
      draw();
      tl = gsap.timeline({ onComplete: done })
        .set(plot.current, { autoAlpha: 1 }, 0)
        .to(".intro-rings", { scale: 1.22, autoAlpha: 0, duration: 0.75, ease: "power2.in" }, 0)
        .to(s, { t: 1, duration: 1.45, ease: "none", onUpdate: draw }, 0.08)
        .to(l, { x: b.left - a.left, y: b.top - a.top, scale: b.width / a.width, duration: 1.1, ease: "power3.inOut" }, 0.05)
        .to(photo.current, { autoAlpha: 1, duration: 0.75, ease: "sine.inOut" }, 0.5)
        .to(root.current, { backgroundColor: "rgba(248,250,244,0)", duration: 0.6, ease: "sine.inOut" }, 0.55)
        .add(() => { html.dataset.intro = "out"; }, 0.75);
      if (speed > 1) tl.timeScale(speed);
    };

    // Any touch, key or scroll hurries it along; the page underneath stays still until it is over.
    const hurry = (e: Event) => {
      if (e.type === "wheel" || e.type === "touchmove") { e.preventDefault(); e.stopImmediatePropagation(); }
      leave(2.4);
    };
    const opts = { capture: true, passive: false }, kinds = ["wheel", "touchmove", "pointerdown", "keydown"];
    const quit = () => { tl?.kill(); done(); };
    const free = () => { kinds.forEach((k) => removeEventListener(k, hurry, opts)); removeEventListener("resize", quit); clearTimeout(id); };
    let id = 0;
    if (html.dataset.intro !== "on") { done(); return; }
    kinds.forEach((k) => addEventListener(k, hurry, opts));
    addEventListener("resize", quit);

    // Leave once the logo has been seen and the first picture is ready, and never later than 3.6s.
    // Timed from when the logo really started moving, so a slow first load does not cut it short.
    const mark = logo.current!.querySelector(".intro-mark")!.getAnimations()[0];
    const began = Number(mark?.startTime ?? performance.now());
    const pic = photo.current!.querySelector("img")!;
    const ready = Promise.all([pic.decode().catch(() => {}), document.fonts.ready]);
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, Math.max(0, began + ms - performance.now())));
    let alive = true;
    Promise.race([Promise.all([ready, wait(1850)]), wait(3600)]).then(() => { if (alive) id = window.setTimeout(() => leave(), 0); });
    return () => { alive = false; tl?.kill(); free(); };
  }, []);

  if (gone) return null;
  return (
    <div ref={root} className="intro" aria-hidden="true">
      <svg className="intro-rings intro-wide" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">{WIDE.map((d, i) => <path key={i} d={d} pathLength={1} style={{ animationDelay: `${(0.4 + i * 0.06).toFixed(2)}s` }} />)}</svg>
      <svg className="intro-rings intro-tall" viewBox="0 0 780 1688" preserveAspectRatio="xMidYMid slice">{TALL.map((d, i) => <path key={i} d={d} pathLength={1} style={{ animationDelay: `${(0.4 + i * 0.05).toFixed(2)}s` }} />)}</svg>
      <div ref={plot} className="intro-plot"><div ref={photo} className="intro-photo"><Img name="field" eager alt="" /></div></div>
      <div ref={logo} className="intro-logo">
        <i className="intro-mark" />
        {CUTS.slice(1).map((x, i) => (
          <span key={x} style={{ clipPath: `inset(0 ${(100 - (x / W) * 100).toFixed(3)}% 0 ${((CUTS[i] / W) * 100).toFixed(3)}%)` }}><i style={{ animationDelay: `${(0.72 + i * 0.065).toFixed(3)}s` }} /></span>
        ))}
      </div>
    </div>
  );
}
