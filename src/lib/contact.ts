// Canales de contacto de la landing. Todos los CTA llevan aquí hasta que
// haya agenda online (entonces se añade su enlace y se cambia el CTA principal).
export const WHATSAPP_NUMBER = "34624536640";
export const EMAIL = "info@konquerai.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/christian-marzal-della-rovere-3455073a7/";

export const whatsappUrl = (message = "Hola, quiero saber más sobre KonquerAI") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const emailUrl = (subject = "Quiero saber más sobre KonquerAI") =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

// Oferta de fundadores (v2, 2026-12-07): el cierre aprobado es «contéstame con un "dentro"».
// Todos los CTA de la oferta abren WhatsApp con ese mensaje ya escrito.
export const PLAZA_MESSAGE = "Dentro. Quiero una de las 5 plazas de fundador de KonquerAI.";
export const plazaUrl = () => whatsappUrl(PLAZA_MESSAGE);
