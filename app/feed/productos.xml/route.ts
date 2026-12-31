import { AVISO_LEGAL, CATEGORIA_GOOGLE, getCatalogo, MARCA, MONEDA, SITIO } from "@/lib/catalogo";

export const dynamic = "force-static";

const ENTIDADES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
const xml = (texto: string) => texto.replace(/[&<>"']/g, (c) => ENTIDADES[c]);

/** Feed con el formato de Google Merchant, el que aceptan la mayoría de los catálogos. */
export function GET() {
  const items = getCatalogo()
    .map(
      (p) => `    <item>
      <g:id>${xml(p.slug)}</g:id>
      <g:title>${xml(p.nombre)}</g:title>
      <g:description>${xml(`${p.descripcion} ${AVISO_LEGAL}`)}</g:description>
      <g:link>${xml(p.url)}</g:link>
      <g:image_link>${xml(p.imagen)}</g:image_link>
      <g:availability>${p.disponible ? "in_stock" : "out_of_stock"}</g:availability>
      <g:price>${p.precio.toFixed(2)} ${MONEDA}</g:price>
      <g:condition>new</g:condition>
      <g:brand>${xml(MARCA)}</g:brand>
      <g:identifier_exists>no</g:identifier_exists>
      <g:google_product_category>${xml(CATEGORIA_GOOGLE)}</g:google_product_category>
      <g:product_type>${xml(`Pisco > ${p.uva}`)}</g:product_type>
      <g:unit_pricing_measure>${p.mililitros} ml</g:unit_pricing_measure>
    </item>`
    )
    .join("\n");

  const cuerpo = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${xml(MARCA)}</title>
    <link>${SITIO}</link>
    <description>Pisco peruano artesanal de Mala, Cañete.</description>
${items}
  </channel>
</rss>
`;
  return new Response(cuerpo, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
