import type { Metadata } from "next";
import DatosEstructurados from "@/components/seo/DatosEstructurados";
import AvisoLegal from "@/components/tienda/AvisoLegal";
import BarraPedido from "@/components/tienda/BarraPedido";
import Cabecera from "@/components/tienda/Cabecera";
import ValleHistoria from "@/components/tienda/ValleHistoria";
import { datosTienda } from "@/lib/catalogo";
import { fuentesMarca } from "@/lib/fuentes-marca";

export const metadata: Metadata = {
  title: "Alma Mala | Pisco peruano artesanal de Mala, Cañete",
  description: "Pisco peruano artesanal de Mala, Cañete. Conoce cada uva y pide en la web.",
};

export default function Home() {
  return (
    <main className={`${fuentesMarca} flex-1 bg-alma-verde-profundo text-alma-blanco-hueso`}>
      <DatosEstructurados datos={datosTienda()} />
      <div className="relative">
        <Cabecera
          sobreFoto
          conPedido
          enlaces={[{ href: "/marca", texto: "La marca" }]}
        />
        <ValleHistoria />
      </div>
      <AvisoLegal />
      <BarraPedido />
    </main>
  );
}
