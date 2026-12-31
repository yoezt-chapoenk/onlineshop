import { whatsappLink } from "@/lib/constants";
import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const href = whatsappLink(
    "Halo Juragan Grosir, saya ingin bertanya tentang produknya.",
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat dengan kami"
      className="whatsapp-float"
    >
      <MessageCircle style={{ width: 20, height: 20 }} />
      <span>Chat dengan kami</span>
    </a>
  );
}
