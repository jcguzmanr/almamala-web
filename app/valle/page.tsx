import type { Metadata } from "next";
import AvisoLegal from "@/components/tienda/AvisoLegal";
import BarraPedido from "@/components/tienda/BarraPedido";
import Cabecera from "@/components/tienda/Cabecera";
import SelectorVersion from "@/components/tienda/SelectorVersion";
import ValleHistoria from "@/components/tienda/ValleHistoria";
import { fuentesMarca } from "@/lib/fuentes-marca";

export const metadata: Metadata = {
  title: "Sabor que deja huella | Alma Mala",
  description: "Pisco peruano artesanal de Mala, Cañete. Conoce cada uva y pide en la web.",
  robots: { index: false, follow: false },
};

export default function VallePage() {
  return (
    <main className={`${fuentesMarca} flex-1 bg-alma-verde-profundo text-alma-blanco-hueso`}>
      <SelectorVersion actual="valle" />
      <div className="relative">
        <Cabecera sobreFoto enlace={{ href: "#pedir", texto: "Pedir" }} />
        <ValleHistoria />
      </div>
      <AvisoLegal />
      <BarraPedido />
    </main>
  );
}
