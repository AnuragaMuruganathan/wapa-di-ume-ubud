import { links, stories } from "@/lib/content";
import Bunds from "./Bunds";
import Img from "./Img";

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const When = ({ d }: { d: string }) => <time dateTime={d}>{fmt.format(new Date(d))}</time>;

export default function Stories() {
  const [lead, ...rest] = stories;
  return (
    <section id="stories" className="stories" data-season="shoot">
      <Bunds seed={15} className="bunds-right" />
      <h2 data-lines>Giving back to the water and the village</h2>
      <a className="lead-story" href={lead.href} target="_blank" rel="noopener">
        <span className="plot" data-plot=""><Img name={lead.img} alt={lead.alt} /></span>
        <span className="lead-text" data-rise><When d={lead.date} /><b>{lead.title}</b><span>{lead.text}</span></span>
      </a>
      <div className="story-list">
        <ul data-rise="kids">
          {rest.map((s) => (
            <li key={s.title}><a href={s.href} target="_blank" rel="noopener"><span className="plot plot-b"><Img name={s.img} alt={s.alt} /></span><span><When d={s.date} /><b>{s.title}</b></span></a></li>
          ))}
        </ul>
        <a className="btn btn-ghost" data-rise href={links.articles} target="_blank" rel="noopener">Read All Articles</a>
      </div>
    </section>
  );
}
