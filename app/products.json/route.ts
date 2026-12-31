import { NextResponse } from "next/server";
import { AVISO_LEGAL, getCatalogo, MARCA, MONEDA } from "@/lib/catalogo";

export const dynamic = "force-static";

/** Misma forma que el products.json de las tiendas Shopify: los asistentes de compra lo buscan ahí. */
export function GET() {
  return NextResponse.json({
    products: getCatalogo().map((p) => ({
      id: p.slug,
      handle: p.slug,
      title: p.nombre,
      body_html: `${p.descripcion} ${AVISO_LEGAL}`,
      vendor: MARCA,
      product_type: "Pisco",
      tags: [p.uva, p.formatoNombre, "Solo mayores de 18"],
      url: p.url,
      images: [{ src: p.imagen, width: 900, height: 1192 }],
      variants: [
        {
          id: p.slug,
          sku: p.slug,
          title: p.formatoNombre,
          price: p.precio.toFixed(2),
          currency: MONEDA,
          available: p.disponible,
        },
      ],
    })),
  });
}
