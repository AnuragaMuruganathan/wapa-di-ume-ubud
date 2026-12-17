"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Booking from "./Booking";
import Img from "./Img";
import type { RiceField } from "./riceField";

const STAGES = [
  ["Planting", "Seedlings in flooded paddies"],
  ["Growing", "Green blades close over"],
  ["Harvest", "Heavy golden heads"],
];

export default function Hero() {
  const root = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), field = useRef<RiceField | null>(null);
  const tween = useRef<gsap.core.Tween | null>(null), season = useRef({ v: 0 });
  const [stage, setStage] = useState(1);
  const [ready, setReady] = useState(false);

  const toStage = (v: number, duration = 2.2) => {
    tween.current?.kill();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) duration = 0.01;
    tween.current = gsap.to(season.current, { v, duration, ease: "sine.inOut", onUpdate: () => field.current?.setSeason(season.current.v) });
  };

  useEffect(() => {
    let off = false, io: IntersectionObserver | null = null, st: ScrollTrigger | null = null;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = async () => {
      const load = import("./riceField");
      // Fetch during the intro, but start the 3D only after it, so the two never compete for frames.
      if (["on", "out"].includes(document.documentElement.dataset.intro ?? "")) await new Promise((r) => { addEventListener("intro:done", r, { once: true }); setTimeout(r, 9000); });
      const { createRiceField } = await load;
      if (off || !canvas.current) return;
      try {
        const f = createRiceField(canvas.current, "/img/field.webp", {
          small: innerWidth < 800,
          still,
          onReady: () => { setReady(true); toStage(1, 4.2); },
        });
        field.current = f;
        io = new IntersectionObserver(([e]) => f.setActive(e.isIntersecting));
        io.observe(canvas.current);
        gsap.registerPlugin(ScrollTrigger);
        if (!still) st = ScrollTrigger.create({ trigger: root.current, start: "top top+=80", end: "bottom top", onUpdate: (s) => f.setScroll(gsap.utils.clamp(0, 1, s.progress * 1.5)) });
      } catch {
        // No WebGL here: the photograph underneath stays in place.
      }
    };
    const id = setTimeout(start, 120);
    return () => { off = true; clearTimeout(id); io?.disconnect(); st?.kill(); tween.current?.kill(); field.current?.dispose(); field.current = null; };
  }, []);

  const move = (e: React.PointerEvent<HTMLElement>, on = true) => {
    const r = e.currentTarget.getBoundingClientRect();
    field.current?.pointer((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, on);
  };

  return (
    <section id="home" ref={root} className="hero" data-season="mist">
      <div className="hero-copy">
        <h1><span className="mask"><span>Wake up in</span></span>{" "}<span className="mask"><span>the rice field</span></span></h1>
        <p className="lead">Wapa di Ume Ubud is a boutique resort 5&nbsp;minutes from Ubud Centre, with rice fields as its centrepiece. The words “di Ume” mean “in the rice field”.</p>
        <Booking />
      </div>
      <div className="hero-field">
        <div className="plot field" onPointerMove={move} onPointerLeave={(e) => move(e, false)}>
          <Img name="field" eager alt="Guests walking through the resort’s rice fields beneath tall coconut palms" />
          <canvas ref={canvas} className={ready ? "is-ready" : ""} aria-hidden="true" />
        </div>
        <div className="stages" role="group" aria-label="Season of the rice field">
          <i className="stage-mark" style={{ transform: `translateX(${stage * 100}%)` }} aria-hidden="true" />
          {STAGES.map(([name, note], i) => (
            <button key={name} aria-pressed={stage === i} onClick={() => { setStage(i); toStage(i); }}><b>{name}</b><small>{note}</small></button>
          ))}
        </div>
      </div>
    </section>
  );
}
