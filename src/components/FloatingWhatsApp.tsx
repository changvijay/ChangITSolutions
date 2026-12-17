import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "917010747878";

export const FloatingWhatsApp = () => {
  const handleWhatsAppClick = () => {
    const message = 'Hello! I\'m interested in your IT solutions. Can we discuss?';
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type="button"
      onClick={handleWhatsAppClick}
      className="group fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_32px_-8px_rgba(37,211,102,0.6)] ring-1 ring-black/5 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--lagoon)]"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-6 w-6 transition-transform group-hover:scale-110" />
    </button>
  );
};
