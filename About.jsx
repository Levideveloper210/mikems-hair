import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import WaButton from "../components/WaButton";
import { PRODUCTS } from "../data/products";
import { SITE } from "../data/site";
import hero from "../assets/hero.webp";

const EXPECT = [
  "A range of styles to explore, from sleek straight hair to full curls and short bobs.",
  "Straight answers to your questions on WhatsApp, by phone or in person.",
  "A welcoming showroom in Owerri where you can see the hair for yourself.",
  "Easy enquiries: message us, call us or walk in.",
];
const VALUES = [
  ["Beauty", "Hair that makes you feel polished and put together."],
  ["Confidence", "We want you to leave feeling like yourself, at your best."],
  ["Care", "Every enquiry gets our attention and respect."],
  ["Honesty", "Clear information on styles and prices before you buy."],
];

export default function About() {
  return (
    <>
      <Seo
        title="About Mikems Hair | Hair Extensions Supplier in Owerri"
        description="Learn about Mikems Hair, a hair extensions supplier at Maris Junction, Ikenegbu Layout, Owerri, Imo State."
      />
      <header className="page-head">
        <div className="wrap">
          <h1>About Mikems Hair</h1>
          <p>A hair extensions supplier in the heart of Ikenegbu Layout, Owerri.</p>
        </div>
      </header>

      <section>
        <div className="wrap split">
          <img src={hero} alt="Gold Mikems Hair signage above wigs displayed on mannequin heads" />
          <div>
            <h2>Our story</h2>
            <p>Mikems Hair is based at Maris Junction in Ikenegbu Layout, Owerri. We believe the right hair does more than change how you look. It changes how you carry yourself.</p>
            <p>Step into our showroom and you will find wigs and extensions in a range of textures and lengths, displayed with care under our gold signage. Whatever look you are after, we are here to help you find hair you love.</p>
          </div>
        </div>
      </section>

      <section className="bg-nude">
        <div className="wrap split">
          <div>
            <h2>What you can expect</h2>
            <ul className="ticks">
              {EXPECT.map((t) => <li key={t}><Check size={20} aria-hidden="true" />{t}</li>)}
            </ul>
          </div>
          <div className="mini-grid">
            {PRODUCTS.map((p) => <img key={p.id} src={p.image} alt={p.alt} loading="lazy" />)}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head"><h2>What we value</h2></div>
          <div className="why">
            {VALUES.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-burgundy cta">
        <div className="wrap">
          <h2>Visit us in Owerri</h2>
          <p>{SITE.address}. We close at {SITE.closing}.</p>
          <div className="actions center-actions">
            <Link to="/contact" className="btn btn-outline">Get directions</Link>
            <WaButton>Chat on WhatsApp</WaButton>
          </div>
        </div>
      </section>
    </>
  );
}
