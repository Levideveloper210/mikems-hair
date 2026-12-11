import WaButton from "./WaButton";

export default function ProductCard({ product }) {
  const { name, category, description, price, image, alt } = product;
  const message = `Hello Mikems Hair, I am interested in the ${name}. Please can you share the price and availability?`;
  return (
    <article className="product">
      <div className="product-img">
        <img src={image} alt={alt} loading="lazy" width="600" height="750" />
      </div>
      <p className="product-cat">{category}</p>
      <h3>{name}</h3>
      <p>{description}</p>
      <p className="price">{price || "Price on request"}</p>
      <WaButton variant="burgundy" className="btn-sm" message={message}>Order on WhatsApp</WaButton>
    </article>
  );
}
