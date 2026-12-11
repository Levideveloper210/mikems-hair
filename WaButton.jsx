import { MessageCircle } from "lucide-react";
import { waLink, GENERAL_MSG } from "../data/site";

export default function WaButton({ message = GENERAL_MSG, variant = "gold", className = "", children = "Chat with us" }) {
  return (
    <a className={`btn btn-${variant} ${className}`} href={waLink(message)} target="_blank" rel="noopener noreferrer">
      <MessageCircle size={18} aria-hidden="true" />
      {children}
    </a>
  );
}
