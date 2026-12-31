import type { MetadataRoute } from "next";
import { SITIO } from "@/lib/catalogo";

/** Todo abierto, también el carrito: los asistentes de compra lo necesitan para pedir. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITIO}/sitemap.xml`,
  };
}
