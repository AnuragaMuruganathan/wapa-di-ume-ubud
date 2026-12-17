import Contact from "@/components/Contact";
import Dining from "@/components/Dining";
import Experiences from "@/components/Experiences";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Motion from "@/components/Motion";
import Offers from "@/components/Offers";
import Stay from "@/components/Stay";
import Stories from "@/components/Stories";
import Story from "@/components/Story";
import Weddings from "@/components/Weddings";
import Wellness from "@/components/Wellness";

const ld = {
  "@context": "https://schema.org", "@type": "Resort", name: "Wapa di Ume Ubud", url: "https://wapadiumeubud.com/",
  telephone: "+62 361 973 178", email: "reservation@wapadiume.com",
  address: { "@type": "PostalAddress", streetAddress: "Jl. Suweta Banjar Bentuyung", addressLocality: "Ubud", addressRegion: "Bali", postalCode: "80571", addressCountry: "ID" },
};

export default function Page() {
  return (
    <>
      <a className="skip" href="#stay">Skip to rooms and villas</a>
      <Intro />
      <Header />
      <main>
        <Hero />
        <Story />
        <Stay />
        <Dining />
        <Wellness />
        <Experiences />
        <Weddings />
        <Offers />
        <Stories />
        <Contact />
      </main>
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
