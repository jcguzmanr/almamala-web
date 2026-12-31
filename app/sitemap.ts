import type { MetadataRoute } from "next";
import { getCatalogo, SITIO } from "@/lib/catalogo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITIO, priority: 1 },
    ...getCatalogo().map((producto) => ({ url: producto.url, priority: 0.9 })),
    { url: `${SITIO}/marca`, priority: 0.5 },
    { url: `${SITIO}/acerca-de`, priority: 0.3 },
  ];
}
