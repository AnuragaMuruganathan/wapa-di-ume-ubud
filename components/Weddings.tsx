import { links } from "@/lib/content";
import Bunds from "./Bunds";
import Img from "./Img";

const packages = [
  ["Di Ume Wedding Package", "https://wapadiumeubud.com/wapa-di-ume-wedding-package/"],
  ["Balinese Wedding Vows", "https://wapadiumeubud.com/balinese-wedding-vows/"],
  ["Simple Wedding Blessing", links.weddings],
];

export default function Weddings() {
  return (
    <section id="weddings" className="weddings" data-season="straw">
      <Bunds seed={11} className="bunds-left" />
      <div className="wed-main plot" data-plot=""><Img name="wed-aisle" alt="Outdoor wedding aisle lined with white umbrellas and palms" /></div>
      <div className="wed-copy">
        <h2 data-lines>Say it among swaying palms and running water</h2>
        <p data-rise>Create memories of a lifetime in the idyllic paddy fields in the heart of Ubud, with three packages to begin from.</p>
        <ul data-rise="kids">
          {packages.map(([n, h]) => <li key={n}><a href={h} target="_blank" rel="noopener"><span>{n}</span><i aria-hidden="true">→</i></a></li>)}
        </ul>
        <figure className="wed-side"><div className="plot plot-b" data-plot=""><Img name="wed-dusk" alt="Pavilion over a lotus pond at dusk, lit by lanterns" /></div></figure>
      </div>
    </section>
  );
}
