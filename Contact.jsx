import { useState } from "react";
import { Phone, MapPin, Clock, Facebook } from "lucide-react";
import Seo from "../components/Seo";
import WaButton from "../components/WaButton";
import { SITE, waLink } from "../data/site";

const FIELDS = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", placeholder: "0801 234 5678" },
  { name: "message", label: "Message", rows: 5, placeholder: "Tell us the style, length or colour you are looking for." },
];
const EMPTY = { name: "", phone: "", message: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^(\+?234|0)[789][01]\d{8}$/.test(v.phone.replace(/[\s-]/g, ""))) e.phone = "Enter a valid Nigerian phone number, like 0801 234 5678.";
  if (v.message.trim().length < 10) e.message = "Write a message of at least 10 characters.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [link, setLink] = useState("");

  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    const url = waLink(`Hello Mikems Hair, my name is ${values.name.trim()}.\nMy phone number is ${values.phone.trim()}.\n\n${values.message.trim()}`);
    window.open(url, "_blank", "noopener,noreferrer");
    setLink(url);
    setValues(EMPTY);
  };

  const info = [
    [Phone, "Call us", SITE.phoneDisplay, `tel:${SITE.phoneTel}`],
    [Facebook, "Facebook", SITE.facebookHandle, SITE.facebook],
    [MapPin, "Visit us", SITE.address],
    [Clock, "Closing time", `We close at ${SITE.closing}`],
  ];

  return (
    <>
      <Seo
        title="Contact Mikems Hair | Hair Vendor in Ikenegbu, Owerri"
        description="Call, WhatsApp or visit Mikems Hair at Maris Junction, 273 Ikenegbu Layout, Owerri, Imo State."
      />
      <header className="page-head">
        <div className="wrap">
          <h1>Contact us</h1>
          <p>Message us on WhatsApp, call, or visit our store in Owerri.</p>
        </div>
      </header>

      <section>
        <div className="wrap contact-grid">
          <div>
            <h2>Reach Mikems Hair</h2>
            <ul className="info">
              {info.map(([Icon, label, value, href]) => (
                <li key={label}>
                  <Icon size={22} aria-hidden="true" />
                  <div>
                    <strong>{label}</strong>
                    {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{value}</a> : <span>{value}</span>}
                  </div>
                </li>
              ))}
            </ul>
            <WaButton>Chat on WhatsApp</WaButton>
          </div>

          <form className="form" onSubmit={onSubmit} noValidate>
            <h2>Send a message</h2>
            {FIELDS.map(({ name, label, rows, ...rest }) => {
              const Tag = rows ? "textarea" : "input";
              return (
                <div className="field" key={name}>
                  <label htmlFor={name}>{label}</label>
                  <Tag id={name} name={name} className="input" rows={rows} value={values[name]} onChange={onChange}
                    aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} {...rest} />
                  {errors[name] && <p className="err" id={`${name}-err`} role="alert">{errors[name]}</p>}
                </div>
              );
            })}
            <button type="submit" className="btn btn-burgundy">Send on WhatsApp</button>
            {link && (
              <p className="ok" role="status">
                Opening WhatsApp with your message. If nothing opened, <a href={link} target="_blank" rel="noopener noreferrer">tap here</a>.
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="map-section">
        <div className="wrap">
          <iframe
            title="Mikems Hair location on Google Maps"
            className="map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.plusCode)}&output=embed`}
          />
        </div>
      </section>
    </>
  );
}
