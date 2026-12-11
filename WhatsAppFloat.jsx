import { MessageCircle } from "lucide-react";
import { waLink } from "../data/site";

export default function WhatsAppFloat() {
  return (
    <a className="wa-float" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Mikems Hair on WhatsApp">
      <MessageCircle size={28} aria-hidden="true" />
    </a>
  );
}
