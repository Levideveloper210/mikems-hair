import { Link } from "react-router-dom";
import { Sparkles, MessageCircle, HeartHandshake, MapPin } from "lucide-react";
import Seo from "../components/Seo";
import WaButton from "../components/WaButton";
import ProductCard from "../components/ProductCard";
import { PRODUCTS } from "../data/products";
import hero from "../assets/hero.webp";

const WHY = [
  [Sparkles, "Beautiful hair selections", "Browse straight, curly and short styles and find the look that suits you."],
  [MessageCircle, "Convenient ordering", "Tap a button, send your enquiry on WhatsApp and get the details you need."],
  [HeartHandshake, "Customer-focused service", "Ask about styles, availability and prices before you decide."],
  [MapPin, "Local Owerri location", "Find us at Maris Junction, Ikenegbu Layout, and see the hair in person."],
];

export default function Home() {
  return (
    <>
      <Seo
        title="Mikems Hair | Hair Extensions Supplier in Owerri, Imo State"
        description="Mikems Hair is a hair extensions supplier at Ikenegbu Layout, Owerri, Imo State. Browse wigs and hair extensions and order on WhatsApp."
      />
      <section className="hero" style={{ backgroundImage: `url(${hero})` }}>
        <div className="wrap">
          <h1>Beautiful Hair. Timeless Confidence.</h1>
          <p>Mikems Hair is a hair extensions supplier in Owerri. Explore our wigs and extensions, then ask questions or place your order on WhatsApp.</p>
          <div className="actions">
            <Link to="/shop" className="btn btn-gold">Explore Our Collection</Link>
            <WaButton variant="outline">Chat With Us</WaButton>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <h2>Featured collection</h2>
            <p>A few of the styles you can enquire about. Prices are shared on request.</p>
          </div>
          <div className="grid">{PRODUCTS.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          <p className="center"><Link to="/shop" className="btn btn-ghost">View the full collection</Link></p>
        </div>
      </section>

      <section className="bg-nude">
        <div className="wrap">
          <div className="section-head"><h2>Why choose Mikems Hair?</h2></div>
          <div className="why">
            {WHY.map(([Icon, title, text]) => (
              <div key={title}>
                <Icon size={26} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <img src={hero} alt="Mikems Hair showroom with a gold Mikems Hair sign and wigs displayed on mannequin heads" loading="lazy" />
          <div>
            <h2>Hair that feels like you</h2>
            <p className="lead">Mikems Hair brings a wide range of wigs and hair extensions to Owerri. Come in, message us or call, and we will help you find hair you love.</p>
            <Link to="/about" className="btn btn-burgundy">Read about us</Link>
          </div>
        </div>
      </section>

      <section className="bg-burgundy cta">
        <div className="wrap">
          <h2>Ready to find your next look?</h2>
          <p>Browse the collection, then message us on WhatsApp to ask about prices and availability.</p>
          <div className="actions center-actions">
            <Link to="/shop" className="btn btn-outline">Browse the collection</Link>
            <WaButton>Chat on WhatsApp</WaButton>
          </div>
        </div>
      </section>
    </>
  );
}
