import type { Metadata } from "next";
import AvisoLegal from "@/components/tienda/AvisoLegal";
import BarraPedido from "@/components/tienda/BarraPedido";
import Cabecera from "@/components/tienda/Cabecera";
import ValleHistoria from "@/components/tienda/ValleHistoria";
import { fuentesMarca } from "@/lib/fuentes-marca";

export const metadata: Metadata = {
  title: "Alma Mala | Pisco peruano artesanal de Mala, Cañete",
  description: "Pisco peruano artesanal de Mala, Cañete. Conoce cada uva y pide en la web.",
};

export default function Home() {
  return (
    <main className={`${fuentesMarca} flex-1 bg-alma-verde-profundo text-alma-blanco-hueso`}>
      <div className="relative">
        <Cabecera
          sobreFoto
          enlaces={[
            { href: "/marca", texto: "La marca" },
            { href: "#pedir", texto: "Pedir" },
          ]}
        />
        <ValleHistoria />
      </div>
      <AvisoLegal />
      <BarraPedido />
    </main>
  );
}
