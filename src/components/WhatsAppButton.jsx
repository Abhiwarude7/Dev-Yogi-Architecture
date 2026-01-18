import React from "react";
import "./WhatsAppButton.css";

const WhatsAppButton = () => {
  const phoneNumber = "919665022283"; // तुमचा नंबर (कंट्री कोडसह)
  const message = "Hello! I am interested in your Architecture services."; // डिफॉल्ट मेसेज

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a 
      href={whatsappLink} 
      className="whatsapp-float" 
      target="_blank" 
      rel="noopener noreferrer"
      title="Contact us on WhatsApp"
    >
      <i className="fab fa-whatsapp my-float"></i>
      <span className="tooltip-text">Chat with us</span>
    </a>
  );
};

export default WhatsAppButton;