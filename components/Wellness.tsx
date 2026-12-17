"use client";
import { useState } from "react";
import { wellness } from "@/lib/content";
import Img from "./Img";

export default function Wellness() {
  const [on, setOn] = useState(0);
  const w = wellness[on];
  return (
    <section id="wellness" className="wellness" data-season="night">
      <div className="well-head">
        <h2 data-lines>Body and mind, back in balance</h2>
        <p data-rise>Ume Spa, yoga, water and quiet, in an oasis of grace and tranquility.</p>
      </div>
      <div className="strips" data-rise="kids" role="group" aria-label="Wellness at the resort">
        {wellness.map((x, i) => (
          <button key={x.name} className={i === on ? "strip is-on" : "strip"} aria-pressed={i === on} onClick={() => setOn(i)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }}>
            <span className="strip-pic"><Img name={x.img} alt={x.alt} /></span>
            <b>{x.name}</b>
          </button>
        ))}
      </div>
      <div className="well-info" aria-live="polite">
        <div key={w.name} className="swap"><strong>{w.meta}</strong><p>{w.text}</p></div>
        <a className="btn btn-gold" href={w.href} target="_blank" rel="noopener">Explore {w.name}</a>
      </div>
    </section>
  );
}
