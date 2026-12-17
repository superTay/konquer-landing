// Recursos gratis del plan de contenido (16-dic-2026): uno por pilar de la oferta.
// Fuente única para /recursos/, las páginas de cada recurso y el bloque de CTA del blog.
// Las URL (href) no se cambian: el CTA de cada post del blog enlaza a ellas.
import { whatsappUrl } from "./contact";

export type PilarId = "presupuesto" | "cuadra" | "caja";

export interface Recurso {
  pilar: PilarId;
  paso: 1 | 2 | 3;
  pilarNombre: string;
  slug: string;
  href: string;
  /** Nombre corto del recurso (tarjetas, enlaces). */
  nombre: string;
  /** H1 de la página del recurso. */
  titulo: string;
  /** Para qué sirve, en una frase (tarjeta del índice y meta description). */
  resumen: string;
  /** Tipo de documento, para el schema y la etiqueta. */
  formato: string;
  /** Mensaje ya escrito del WhatsApp de este pilar. */
  whatsappMensaje: string;
}

export const RECURSOS: Recurso[] = [
  {
    pilar: "presupuesto",
    paso: 1,
    pilarNombre: "Presupuesto en el día",
    slug: "plantilla-presupuesto-por-partidas",
    href: "/recursos/plantilla-presupuesto-por-partidas/",
    nombre: "Plantilla de presupuesto por partidas",
    titulo: "Plantilla de presupuesto de reforma por partidas",
    resumen:
      "Un presupuesto ordenado por capítulos y partidas, con las cuentas hechas, el IVA y las condiciones de pago. Lo rellenas en el móvil o lo imprimes.",
    formato: "Plantilla",
    whatsappMensaje:
      "Hola Christian, he usado la plantilla de presupuesto por partidas. Quiero ver cómo sacar mis presupuestos en el día.",
  },
  {
    pilar: "cuadra",
    paso: 2,
    pilarNombre: "Todo cuadra",
    slug: "checklist-papeles-gestor",
    href: "/recursos/checklist-papeles-gestor/",
    nombre: "Checklist de papeles para el gestor",
    titulo: "Checklist de papeles que te pide el gestor cada trimestre",
    resumen:
      "La lista de facturas, albaranes y extractos que tienes que juntar cada trimestre, con las fechas del IVA (303) y del IRPF (130).",
    formato: "Checklist",
    whatsappMensaje:
      "Hola Christian, he usado el checklist de papeles para el gestor. Quiero ver cómo tener las facturas siempre en orden.",
  },
  {
    pilar: "caja",
    paso: 3,
    pilarNombre: "Caja sin sustos",
    slug: "prevision-de-caja",
    href: "/recursos/prevision-de-caja/",
    nombre: "Hoja de previsión de caja",
    titulo: "Hoja de previsión de caja a 8 semanas para autónomos de reformas",
    resumen:
      "Apunta lo que vas a cobrar y lo que vas a pagar las próximas 8 semanas y mira, con tiempo, qué semana va a ir justa la caja.",
    formato: "Hoja de cálculo",
    whatsappMensaje:
      "Hola Christian, he usado la hoja de previsión de caja. Quiero ver cómo saber con semanas de margen cómo va a ir mi caja.",
  },
];

export const recursoPorPilar = (pilar: PilarId) => RECURSOS.find((r) => r.pilar === pilar)!;
export const recursoPorSlug = (slug: string) => RECURSOS.find((r) => r.slug === slug)!;
export const recursoWhatsappUrl = (r: Recurso) => whatsappUrl(r.whatsappMensaje);

export const SITE = "https://www.konquerai.com";
