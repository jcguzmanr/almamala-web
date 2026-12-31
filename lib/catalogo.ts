import { getFormatos, NOTAS_UVA, type FormatoId, type UvaId } from "@/lib/tienda";
import { getZonesConfig } from "@/lib/zones-config";

/**
 * Catálogo público para buscadores y asistentes de compra (Grok Bot y otros).
 * Todo sale de getFormatos(), así que un cambio en productos.json llega solo
 * a las páginas de producto, a los datos estructurados y a los feeds.
 */
export const SITIO = "https://almamalapisco.com";
export const MARCA = "Alma Mala";
export const MONEDA = "PEN";
export const AVISO_LEGAL =
  "TOMAR BEBIDAS ALCOHÓLICAS EN EXCESO ES DAÑINO. Solo para mayores de 18.";
/** Categoría de la taxonomía de Google, la que usan casi todos los feeds. */
export const CATEGORIA_GOOGLE =
  "Food, Beverages & Tobacco > Beverages > Alcoholic Beverages > Liquor & Spirits";

export type ProductoCatalogo = {
  slug: string;
  nombre: string;
  descripcion: string;
  uva: UvaId;
  formato: FormatoId;
  formatoNombre: string;
  mililitros: number;
  precio: number;
  disponible: boolean;
  url: string;
  imagen: string;
};

const SLUG_UVA: Record<UvaId, string> = {
  Italia: "italia",
  "Mosto Verde": "mosto-verde",
  Quebranta: "quebranta",
};
const MILILITROS: Record<FormatoId, number> = { "500": 500, "750": 750, "4l": 4000 };
const SLUG_FORMATO: Record<FormatoId, string> = { "500": "500ml", "750": "750ml", "4l": "damajuana-4l" };
/** Fotos reales de 900 × 1192, el tamaño que piden los feeds. */
const FOTO: Record<FormatoId, string> = {
  "500": "/images/500ML.png",
  "750": "/images/750ML.png",
  "4l": "/images/DAMAJUANA.png",
};

/** Productos sin stock por ahora: pon aquí su slug y todos los canales lo muestran agotado. */
const AGOTADOS: string[] = [];

export function getCatalogo(): ProductoCatalogo[] {
  return getFormatos().flatMap((formato) =>
    formato.opciones.map(({ uva, precio }) => {
      const slug = `${SLUG_UVA[uva]}-${SLUG_FORMATO[formato.id]}`;
      return {
        slug,
        nombre: `Pisco ${uva} Alma Mala, ${formato.nombre}`,
        descripcion: `Pisco peruano artesanal de Mala, Cañete. ${NOTAS_UVA[uva]} Presentación: ${formato.nombre}.`,
        uva,
        formato: formato.id,
        formatoNombre: formato.nombre,
        mililitros: MILILITROS[formato.id],
        precio,
        disponible: !AGOTADOS.includes(slug),
        url: `${SITIO}/pisco/${slug}`,
        imagen: `${SITIO}${FOTO[formato.id]}`,
      };
    })
  );
}

export function getProductoPorSlug(slug: string): ProductoCatalogo | undefined {
  return getCatalogo().find((producto) => producto.slug === slug);
}

/** "Zona 1: S/ 15 (Distritos: ...)", tal como lo cobra el carrito. */
export function getEnvios(): string[] {
  return getZonesConfig().map(
    (zona) =>
      `${zona.name}: ${zona.price === null ? "costo por coordinar" : `S/ ${zona.price}`} (${zona.description})`
  );
}

export function datosProducto(producto: ProductoCatalogo) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${producto.url}#producto`,
    name: producto.nombre,
    description: producto.descripcion,
    sku: producto.slug,
    url: producto.url,
    image: [producto.imagen],
    category: CATEGORIA_GOOGLE,
    brand: { "@type": "Brand", name: MARCA },
    countryOfOrigin: { "@type": "Country", name: "Perú" },
    size: producto.formatoNombre,
    audience: { "@type": "PeopleAudience", suggestedMinAge: 18 },
    offers: {
      "@type": "Offer",
      url: producto.url,
      price: producto.precio.toFixed(2),
      priceCurrency: MONEDA,
      availability: `https://schema.org/${producto.disponible ? "InStock" : "OutOfStock"}`,
      itemCondition: "https://schema.org/NewCondition",
      eligibleRegion: { "@type": "Country", name: "Perú" },
      seller: { "@id": `${SITIO}/#organizacion` },
    },
  };
}

export function datosTienda() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITIO}/#organizacion`,
        name: MARCA,
        legalName: "Alma Mala S.A.C.",
        url: SITIO,
        logo: `${SITIO}/images/v2/logo.webp`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITIO}/#sitio`,
        name: MARCA,
        url: SITIO,
        inLanguage: "es-PE",
        publisher: { "@id": `${SITIO}/#organizacion` },
      },
      {
        "@type": "ItemList",
        name: "Piscos Alma Mala",
        itemListElement: getCatalogo().map((producto, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: producto.nombre,
          url: producto.url,
        })),
      },
    ],
  };
}
