import type { CartItem } from "@/types/cart";
import { getProductos } from "@/lib/productos";
import { parsePrice } from "@/lib/cart";

export type FormatoId = "500" | "750" | "4l";
export type UvaId = "Italia" | "Mosto Verde" | "Quebranta";

export type Formato = {
  id: FormatoId;
  nombre: string;
  detalle: string;
  foto: { src: string; width: number; height: number };
  opciones: { uva: UvaId; precio: number; item: Omit<CartItem, "cantidad"> }[];
};

const FORMATOS: Omit<Formato, "opciones">[] = [
  {
    id: "500",
    nombre: "500 ml",
    detalle: "Para llevar a una cena",
    foto: { src: "/images/v2/500ML.webp", width: 230, height: 1100 },
  },
  {
    id: "750",
    nombre: "750 ml",
    detalle: "Para tener en casa",
    foto: { src: "/images/v2/750ML.webp", width: 313, height: 1100 },
  },
  {
    id: "4l",
    nombre: "Damajuana 4 L",
    detalle: "Para la mesa larga",
    foto: { src: "/images/v2/DAMAJUANA.webp", width: 496, height: 1100 },
  },
];

const UVAS: UvaId[] = ["Italia", "Mosto Verde", "Quebranta"];

/** Qué cambia en el vaso con cada uva. Texto corto para elegir rápido. */
export const NOTAS_UVA: Record<UvaId, string> = {
  Italia: "Aromática y frutal. Para sours y chilcanos.",
  "Mosto Verde": "Suave y sedoso. Para tomarlo solo, despacio.",
  Quebranta: "Con carácter y poco perfume. Para cócteles.",
};

/**
 * Reordena productos.json por formato: primero la botella, luego la uva.
 * Los precios y los ids del carrito salen del catálogo, sin duplicarlos.
 * Quebranta solo se ofrece en damajuana (regla R-06 de la marca).
 */
export function getFormatos(): Formato[] {
  const opciones: Record<FormatoId, Formato["opciones"]> = { "500": [], "750": [], "4l": [] };

  for (const producto of getProductos()) {
    for (const presentacion of producto.items) {
      const esDamajuana = presentacion.imagen === "DAMAJUANA";
      const uva = (esDamajuana ? presentacion.volumen : producto.categoria) as UvaId;
      if (!esDamajuana && uva === "Quebranta") continue;

      const formato: FormatoId = esDamajuana
        ? "4l"
        : presentacion.imagen === "750ML"
          ? "750"
          : "500";
      const precio = parsePrice(presentacion.precio);

      opciones[formato].push({
        uva,
        precio,
        item: {
          productoId: `${producto.categoria}-${producto.tipoPisco}`,
          tipoPisco: producto.tipoPisco,
          categoria: producto.categoria,
          volumen: presentacion.volumen,
          precio,
          imagen: presentacion.imagen,
        },
      });
    }
  }

  return FORMATOS.map((formato) => ({
    ...formato,
    opciones: opciones[formato.id].sort((a, b) => UVAS.indexOf(a.uva) - UVAS.indexOf(b.uva)),
  }));
}

export function precioDesde(formato: Formato): number {
  return Math.min(...formato.opciones.map((opcion) => opcion.precio));
}

/** "S/ 30" si es entero, "S/ 30.50" si no. */
export function soles(monto: number): string {
  return `S/ ${Number.isInteger(monto) ? monto : monto.toFixed(2)}`;
}
