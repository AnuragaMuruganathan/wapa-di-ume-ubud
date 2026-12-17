"use client";
import { useEffect, useState } from "react";
import { links } from "@/lib/content";

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const add = (s: string, n: number) => { const d = new Date(`${s}T12:00`); d.setDate(d.getDate() + n); return iso(d); };

export default function Booking() {
  const [today, setToday] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [guests, setGuests] = useState("2");
  const [err, setErr] = useState("");
  useEffect(() => { const t = iso(new Date()); setToday(t); setFrom(add(t, 14)); setTo(add(t, 17)); }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!from || from < today) { setErr("Choose a check-in date from today onwards."); document.getElementById("checkin")?.focus(); return; }
    if (!to || to <= from) { setErr("Choose a check-out date after your check-in date."); document.getElementById("checkout")?.focus(); return; }
    setErr("");
    const occ = encodeURIComponent(encodeURIComponent(JSON.stringify([{ adults: Number(guests), children: 0, ages: "" }])));
    window.open(`${links.booking}/wapadiumeubud/${from}/${to}/${guests}/0/?cp=direct&rrc=1&adults=${guests}&occupancies=${occ}&occp=1`, "_blank", "noopener");
  };
  return (
    <form className="booking" onSubmit={submit} noValidate>
      <label>Check in<input id="checkin" name="checkin" type="date" autoComplete="off" min={today} value={from} onChange={(e) => { const v = e.target.value; setFrom(v); setErr(""); if (v && to <= v) setTo(add(v, 1)); }} /></label>
      <label>Check out<input id="checkout" name="checkout" type="date" autoComplete="off" min={from || today} value={to} aria-invalid={!!err} aria-describedby="book-err" onChange={(e) => { setTo(e.target.value); setErr(""); }} /></label>
      <label>Guests<select name="adults" value={guests} onChange={(e) => setGuests(e.target.value)}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n}>{n}</option>)}</select></label>
      <button className="btn">Check Availability</button>
      <p id="book-err" className="err" aria-live="polite">{err}</p>
    </form>
  );
}
