/**
 * Páginas que aún tienen texto de relleno: responden 404 y no se enlazan.
 * El contenido sigue en data/pages-content.json. Para mostrar una, quítala de aquí.
 */
const PAGINAS_OCULTAS = [
  "terminos-y-condiciones",
  "preguntas-frecuentes",
  "diversidad",
  "descuento-botellas-retornables",
  "gift-card",
];

export function estaOculta(slug: string): boolean {
  return PAGINAS_OCULTAS.includes(slug);
}
