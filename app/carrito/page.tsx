import Cart from "@/components/cart/Cart";
import AvisoLegal from "@/components/tienda/AvisoLegal";
import Cabecera from "@/components/tienda/Cabecera";
import { fuentesMarca } from "@/lib/fuentes-marca";

export default function CarritoPage() {
  return (
    <main className={`${fuentesMarca} flex-1 bg-alma-verde-profundo text-alma-blanco-hueso`}>
      <Cabecera enlaces={[{ href: "/#pedir", texto: "Seguir comprando" }]} />
      <Cart />
      <AvisoLegal />
    </main>
  );
}
