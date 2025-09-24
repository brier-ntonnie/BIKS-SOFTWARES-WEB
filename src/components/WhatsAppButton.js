import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import "../Pages/Home/Home.css"; // Ensure CSS is imported

const WhatsAppButton = () => (
  <a
    href="https://wa.me/message/LMM656IKIJUFM1"
    target="_blank" title="The CEO"
    rel="noopener noreferrer"
    className="whatsapp-float"
    aria-label="Chat on WhatsApp"
  >
    <FaWhatsapp size={48} color="#ffffff" />
  </a>
);

export default WhatsAppButton;