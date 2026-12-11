import { Link } from "react-router-dom";
import { Phone, MapPin, Facebook } from "lucide-react";
import { SITE } from "../data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div>
          <p className="brand">Mikems <span>Hair</span></p>
          <p>Hair extensions supplier in Owerri, Imo State.</p>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <address>
          <h2>Find us</h2>
          <a href={`tel:${SITE.phoneTel}`}><Phone size={16} aria-hidden="true" /> {SITE.phoneDisplay}</a>
          <a href={SITE.facebook} target="_blank" rel="noopener noreferrer"><Facebook size={16} aria-hidden="true" /> {SITE.facebookHandle}</a>
          <span><MapPin size={16} aria-hidden="true" /> {SITE.address}</span>
        </address>
      </div>
      <p className="wrap copyright">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
    </footer>
  );
}
