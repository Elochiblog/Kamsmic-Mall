import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "./Icons";

/** Round WhatsApp button fixed to the corner of every page. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      aria-label="Chat with the leasing team on WhatsApp"
      className="fixed right-4 bottom-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-cocoa/30 hover:brightness-110 md:right-6 md:bottom-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
