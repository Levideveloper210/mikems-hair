// Sample catalogue. These are placeholders, not confirmed stock.
// To edit: change any field. To add: copy an entry. To remove: delete it.
// Leave price as "" to show "Price on request", or type e.g. "₦00,000".
import straight from "../assets/straight.webp";
import fringe from "../assets/fringe.webp";
import curly from "../assets/curly.webp";
import bob from "../assets/bob.webp";

export const CATEGORIES = ["All", "Straight", "Curly", "Bob & Short"];

export const PRODUCTS = [
  { id: "bone-straight", name: "Bone Straight Wig", category: "Straight", price: "",
    description: "Sleek, long and silky straight hair with a smooth, polished finish.",
    image: straight, alt: "Long bone straight black wig on a mannequin head" },
  { id: "fringe-wig", name: "Fringe Wig", category: "Straight", price: "",
    description: "Straight hair with a full fringe for a soft, face-framing style.",
    image: fringe, alt: "Straight black wig with a full fringe on a mannequin head" },
  { id: "curly-wig", name: "Curly Wig", category: "Curly", price: "",
    description: "Full, bouncy curls with natural volume for a bold, beautiful look.",
    image: curly, alt: "Voluminous black curly wig on a mannequin head" },
  { id: "bob-wig", name: "Short Bob Wig", category: "Bob & Short", price: "",
    description: "A neat, chin-length bob that is easy to style and wear.",
    image: bob, alt: "Short black bob wig on a mannequin head" },
];
