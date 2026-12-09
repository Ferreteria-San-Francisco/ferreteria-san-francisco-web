// Números de WhatsApp en formato internacional (54 9 + característica + número),
// que es el que pide wa.me.

// Celular del local (0381 405-2439): atiende todo el año desde San Pedro de Colalao.
export const WHATSAPP_LOCAL = '5493814052439';

// Celular personal (11 3150-9571): responde más rápido, desde Buenos Aires.
export const WHATSAPP_PERSONAL = '5491131509571';

// Link para que los clientes dejen una reseña en el perfil de Google.
export const GOOGLE_RESENAS = 'https://g.page/r/CUyPhqklqlJ-EAE/review';

export function whatsappUrl(numero, mensaje) {
  const base = `https://wa.me/${numero}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}
