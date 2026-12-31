import { AVISO_LEGAL, getCatalogo, getEnvios, SITIO } from "@/lib/catalogo";
import { soles } from "@/lib/tienda";

export const dynamic = "force-static";

/** Guía corta para asistentes. Actualízala cuando la web acepte pagos en línea. */
export function GET() {
  const cuerpo = `# Alma Mala

> Pisco peruano artesanal de Mala, Cañete. ${AVISO_LEGAL}

## Productos

${getCatalogo()
  .map((p) => `- [${p.nombre}](${p.url}): ${soles(p.precio)}${p.disponible ? "" : ", agotado por ahora"}`)
  .join("\n")}

## Cómo se compra

1. Abre la página del producto, elige la cantidad y agrégalo al pedido.
2. En ${SITIO}/carrito elige la entrega.
3. El pedido se abre escrito en WhatsApp. Ahí una persona coordina el pago y la entrega.

La web todavía no cobra con tarjeta: el pago lo confirma una persona por WhatsApp.
La compra es solo para mayores de 18 años.

## Entrega

${getEnvios().map((e) => `- ${e}`).join("\n")}

## Catálogo para máquinas

- [Feed XML, formato Google Merchant](${SITIO}/feed/productos.xml)
- [Catálogo JSON](${SITIO}/products.json)
- [Mapa del sitio](${SITIO}/sitemap.xml)
`;
  return new Response(cuerpo, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
