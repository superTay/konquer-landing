// Pilares del plan de contenido (16-dic-2026): el sistema KonquerAI en 3 pasos.
// Cada post del blog lleva `pilar` en el frontmatter y termina con el CTA de su pilar:
// el recurso gratis del pilar + WhatsApp con un mensaje propio.
// Las URL de los recursos salen de ./recursos.ts (fuente única de los recursos).
// Copy: sin precios, sin nombres de asistentes y sin hablar de IA, app, software ni plataforma
// (fuente: iamasters-os/konquerai/01-estrategia/oferta/oferta-konquerai.md).
import { whatsappUrl } from "./contact";
import { recursoPorPilar } from "./recursos";

export type Pilar = "sistema" | "presupuesto" | "cuadra" | "caja";

export interface PilarInfo {
  /** Etiqueta corta del paso, encima del titular del CTA. */
  paso: string;
  titular: string;
  texto: string;
  recursoUrl: string;
  recursoLabel: string;
  whatsappMessage: string;
  /** Titular de la lista de satélites en la pieza madre del pilar. */
  listaTitulo: string;
}

export const PILARES: Record<Pilar, PilarInfo> = {
  sistema: {
    paso: "El sistema KonquerAI en 3 pasos",
    titular: "Mitad de papeleo. Todo en orden. En tu primer mes.",
    texto:
      "Presupuesto en el día, todo cuadra y caja sin sustos. Empieza por los recursos gratis: la plantilla de presupuesto, el checklist para el gestor y la previsión de caja.",
    recursoUrl: "/recursos/",
    recursoLabel: "Ver los recursos gratis",
    whatsappMessage:
      "Hola Christian, vengo del blog. Quiero quitarme la mitad del papeleo. ¿Me cuentas cómo lo hacéis?",
    listaTitulo: "Todas las guías del sistema",
  },
  presupuesto: {
    paso: "Paso 1 · Presupuesto en el día",
    titular: "Que el presupuesto salga el mismo día, no a las tantas de la noche",
    texto:
      "Llévate gratis la plantilla de presupuesto por partidas: ordena cada trabajo para que el cliente entienda el precio y a ti no se te quede nada fuera.",
    recursoUrl: recursoPorPilar("presupuesto").href,
    recursoLabel: "Descargar la plantilla gratis",
    whatsappMessage:
      "Hola Christian, vengo del blog. Quiero sacar mis presupuestos en el día. ¿Me cuentas cómo?",
    listaTitulo: "Todas las guías de presupuestos",
  },
  cuadra: {
    paso: "Paso 2 · Todo cuadra",
    titular: "Facturas y albaranes en su sitio, sin pelearte con la carpeta cada trimestre",
    texto:
      "Llévate gratis el checklist de papeles para el gestor: lo que tienes que tener a mano cada trimestre para mandárselo todo de una vez.",
    recursoUrl: recursoPorPilar("cuadra").href,
    recursoLabel: "Descargar el checklist gratis",
    whatsappMessage:
      "Hola Christian, vengo del blog. Quiero tener mis facturas y albaranes en orden sin ir detrás del gestor. ¿Me cuentas cómo?",
    listaTitulo: "Todas las guías de facturas y papeles",
  },
  caja: {
    paso: "Paso 3 · Caja sin sustos",
    titular: "Que no te pille por sorpresa quedarte justo de caja",
    texto:
      "Llévate gratis la hoja de previsión de caja: apunta lo que te deben y lo que tienes que pagar, y verás con semanas de margen cuándo va a ir justa.",
    recursoUrl: recursoPorPilar("caja").href,
    recursoLabel: "Descargar la hoja de caja gratis",
    whatsappMessage:
      "Hola Christian, vengo del blog. Quiero saber con semanas de margen cuándo voy a ir justo de caja. ¿Me cuentas cómo?",
    listaTitulo: "Todas las guías de cobros y caja",
  },
};

/** Pilar del post; sin pilar asignado, el CTA general del sistema. */
export const pilarDe = (pilar?: Pilar) => PILARES[pilar ?? "sistema"];

export const pilarWhatsappUrl = (pilar?: Pilar) => whatsappUrl(pilarDe(pilar).whatsappMessage);
