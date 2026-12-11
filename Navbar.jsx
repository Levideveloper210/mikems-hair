import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import WaButton from "./WaButton";

const LINKS = [["/", "Home"], ["/shop", "Shop"], ["/about", "About Us"], ["/contact", "Contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <nav className="wrap nav" aria-label="Main">
        <Link to="/" className="brand" aria-label="Mikems Hair home">Mikems <span>Hair</span></Link>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav-links" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
        <div id="nav-links" className={`nav-links${open ? " open" : ""}`}>
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `link${isActive ? " active" : ""}`}>{label}</NavLink>
          ))}
          <WaButton className="btn-sm" message="Hello Mikems Hair, I would like to make an enquiry.">WhatsApp us</WaButton>
        </div>
      </nav>
    </header>
  );
}
