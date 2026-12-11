import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Seo from "../components/Seo";
import WaButton from "../components/WaButton";
import ProductCard from "../components/ProductCard";
import { PRODUCTS, CATEGORIES } from "../data/products";

export default function Shop() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q))
    );
  }, [category, query]);

  return (
    <>
      <Seo
        title="Shop Hair Extensions & Wigs in Owerri | Mikems Hair"
        description="Browse straight, curly and bob wigs and hair extensions from Mikems Hair in Owerri, Imo State. Order or ask for prices on WhatsApp."
      />
      <header className="page-head">
        <div className="wrap">
          <h1>Our collection</h1>
          <p>Find a style you love, then tap Order on WhatsApp to ask for the price and availability.</p>
        </div>
      </header>
      <section>
        <div className="wrap">
          <div className="toolbar">
            <div className="search">
              <Search size={18} aria-hidden="true" />
              <input className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search styles, e.g. curly" aria-label="Search the collection" />
            </div>
            <div className="chips" role="group" aria-label="Filter by category">
              {CATEGORIES.map((c) => (
                <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
              ))}
            </div>
          </div>

          {results.length ? (
            <div className="grid">{results.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          ) : (
            <div className="empty">
              <h2>No styles match your search</h2>
              <p>Clear the search or pick another category, or ask us about the style you have in mind.</p>
              <WaButton variant="burgundy" message={`Hello Mikems Hair, I am looking for "${query.trim() || category}". Do you have it available?`}>Ask on WhatsApp</WaButton>
            </div>
          )}

          <div className="ask">
            <h2>Looking for something else?</h2>
            <p>Our collection changes, so message us for other lengths, textures, frontals and closures.</p>
            <WaButton>Ask about other collections</WaButton>
          </div>
        </div>
      </section>
    </>
  );
}
