"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Page-wide motion: smooth scroll, season colours, settling into sections, and the plot reveals. */
export default function Motion() {
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const sections = gsap.utils.toArray<HTMLElement>("main > section");
    const header = () => document.querySelector<HTMLElement>(".header")!.offsetHeight;
    let lenis: Lenis | null = null;
    let idle = 0;
    // True while a link is carrying the page, so a slow frame is never mistaken for the visitor stopping.
    let travelling = false;
    const takeOver = () => { travelling = false; };

    const go = (id: string, push = true) => {
      const el = document.getElementById(id);
      if (!el) return;
      const y = Math.max(0, el.getBoundingClientRect().top + scrollY - header());
      clearTimeout(idle);
      if (lenis) {
        travelling = true;
        lenis.scrollTo(y, { duration: 1.25, easing: (t) => 1 - Math.pow(1 - t, 4), onComplete: takeOver });
      }
      else scrollTo(0, y);
      if (push && location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      const target = a && document.getElementById(a.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      go(target.id);
      const book = "book" in a!.dataset ? document.getElementById("checkin") : null;
      if (!book) target.setAttribute("tabindex", "-1");
      (book ?? target).focus({ preventScroll: true });
    };
    const onPop = () => go(location.hash.slice(1) || "home", false);
    document.addEventListener("click", onClick);
    addEventListener("popstate", onPop);
    addEventListener("wheel", takeOver, { passive: true });
    addEventListener("touchstart", takeOver, { passive: true });

    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!still) {
      lenis = new Lenis({ lerp: 0.11 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      // Once the wheel goes quiet close to a section, settle so it fills the screen exactly.
      if (matchMedia("(pointer: fine) and (min-width: 1000px)").matches) {
        lenis.on("scroll", () => {
          clearTimeout(idle);
          if (travelling) return;
          idle = window.setTimeout(() => {
            const h = header();
            for (const s of sections) {
              const d = s.getBoundingClientRect().top - h;
              if (Math.abs(d) > 2 && Math.abs(d) < innerHeight * 0.24) {
                // Inside the sideways walk the section is sticky, so only settle when entering it.
                if (d < 0 && s.id === "experiences") continue;
                lenis!.scrollTo(scrollY + d, { duration: 0.7 });
                break;
              }
            }
          }, 170);
        });
      }
    }

    const ctx = gsap.context(() => {
      sections.forEach((s) => {
        ScrollTrigger.create({
          trigger: s, start: "top 52%", end: "bottom 52%",
          onToggle: (t) => {
            if (!t.isActive) return;
            root.dataset.season = s.dataset.season || "mist";
            document.querySelectorAll<HTMLElement>("[data-nav]").forEach((a) => {
              if (a.dataset.nav === s.id) a.setAttribute("aria-current", "true");
              else a.removeAttribute("aria-current");
            });
          },
        });
      });
      if (still) return;

      // Reveals belong to their section, not to each element: a one-screen section shows its last row
      // without further scrolling, so nothing may wait for its own position.
      const enter = (el: Element) => ({ trigger: el.closest("section"), start: "top 58%", once: true });
      gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
        SplitText.create(el, {
          type: "lines", mask: "lines", autoSplit: true, linesClass: "line",
          onSplit: (self) => gsap.from(self.lines, { yPercent: 105, rotate: 1.5, duration: 1.05, ease: "power4.out", stagger: 0.09, scrollTrigger: enter(el) }),
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        const kids = el.dataset.rise === "kids" ? Array.from(el.children) : [el];
        gsap.from(kids, { y: 26, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, delay: 0.15, scrollTrigger: enter(el) });
      });
      // Every picture opens from a sliver into the hand-cut plot of the logo.
      gsap.utils.toArray<HTMLElement>("[data-plot]").forEach((el, i) => {
        const from = i % 2 ? "inset(0% 0% 100% 0%)" : "inset(0% 100% 0% 0%)";
        gsap.fromTo(el, { clipPath: from, transition: "none" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "power3.inOut", clearProps: "clipPath,transition", scrollTrigger: enter(el) });
      });
      gsap.utils.toArray<SVGElement>(".bunds").forEach((svg) => {
        gsap.fromTo(svg.querySelectorAll("path"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", stagger: 0.03, scrollTrigger: { trigger: svg, start: "top 90%", end: "top 5%", scrub: 0.6 } });
      });
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const boot = location.hash ? window.setTimeout(() => go(location.hash.slice(1), false), 250) : 0;

    return () => {
      ctx.revert();
      clearTimeout(idle);
      clearTimeout(boot);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      document.removeEventListener("click", onClick);
      removeEventListener("popstate", onPop);
      removeEventListener("wheel", takeOver);
      removeEventListener("touchstart", takeOver);
    };
  }, []);
  return null;
}
