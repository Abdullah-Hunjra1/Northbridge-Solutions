
import { FaWhatsapp } from "react-icons/fa";
const WhatsAppButton = () => {
  const phoneNumber = "923274309705";

  const message =
    "Hi, I'm interested in your services. I'd like to discuss a project with your team.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-6 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110 hover:bg-[#20BA5A]"
    >
      <FaWhatsapp size={28} fill="white" className="text-[#25D366]" />
    </a>
  );
};

export default WhatsAppButton;
