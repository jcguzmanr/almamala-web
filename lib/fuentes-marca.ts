import { Montserrat, Playfair_Display } from "next/font/google";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

/** Tipografía del estilo "Valle de luz": Playfair Display y Montserrat. */
export const fuentesMarca = `${montserrat.variable} ${playfair.variable} font-sans`;
