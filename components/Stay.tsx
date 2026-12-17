"use client";
import { useRef, useState } from "react";
import { rooms } from "@/lib/content";
import Bunds from "./Bunds";
import Img from "./Img";

const all = new Set(rooms.map((_, n) => n));

export default function Stay() {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [seen, setSeen] = useState(() => new Set([0]));
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const pick = (n: number) => {
    if (n === i) return;
    setPrev(i);
    setI(n);
    // On phones the names are a swipe row: bring the chosen one to the middle.
    const t = tabs.current[n], row = t?.parentElement;
    if (t && row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: t.offsetLeft - (row.clientWidth - t.offsetWidth) / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    setSeen((s) => new Set(s).add(n));
  };
  const key = (e: React.KeyboardEvent) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    const n = e.key === "Home" ? 0 : e.key === "End" ? rooms.length - 1 : d ? (i + d + rooms.length) % rooms.length : -1;
    if (n < 0) return;
    e.preventDefault();
    pick(n);
    tabs.current[n]?.focus();
  };
  const r = rooms[i];
  const layer = (n: number) => `layer${n === i ? " is-on" : n === prev ? " is-prev" : ""}${i > prev ? " down" : " up"}`;
  return (
    <section id="stay" className="stay" data-season="straw" onPointerEnter={() => setSeen(all)}>
      <Bunds seed={4} className="bunds-left" />
      <div className="stay-list">
        <h2 data-lines>Seven ways to sleep beside the rice</h2>
        <div className="tabs" role="tablist" aria-label="Rooms and villas" aria-orientation="vertical" onKeyDown={key} data-rise>
          {rooms.map((x, n) => (
            <button key={x.id} id={`tab-${x.id}`} ref={(el) => { tabs.current[n] = el; }} role="tab" aria-selected={n === i} aria-controls="room" tabIndex={n === i ? 0 : -1} onClick={() => pick(n)} onPointerEnter={(e) => { if (e.pointerType === "mouse") pick(n); }}>
              <i aria-hidden="true" /><span>{x.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div id="room" className="room" role="tabpanel" aria-labelledby={`tab-${r.id}`}>
        <div className="room-main plot" data-plot="">
          {rooms.map((x, n) => <div key={x.id} className={layer(n)} aria-hidden={n !== i}>{seen.has(n) && <Img name={`stay-${x.id}`} alt={`${x.name} at Wapa di Ume Ubud`} />}</div>)}
        </div>
        <div className="room-side plot plot-b" data-plot="">
          {rooms.map((x, n) => <div key={x.id} className={layer(n)} aria-hidden="true">{seen.has(n) && <Img name={`stay-${x.id}-b`} alt="" />}</div>)}
        </div>
        <div className="room-info" key={r.id}>
          <div><h3>{r.name}</h3><p>{r.text}</p></div>
          <ul><li>{r.size}</li><li>{r.bed} bed</li></ul>
          <a className="btn btn-small" href={r.href} target="_blank" rel="noopener" aria-label={`View ${r.name}`}>View Room</a>
        </div>
      </div>
    </section>
  );
}
