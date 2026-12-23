import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AvisoLegal from "@/components/tienda/AvisoLegal";
import BarraPedido from "@/components/tienda/BarraPedido";
import Cabecera from "@/components/tienda/Cabecera";
import Compra from "@/components/tienda/Compra";
import SelectorVersion from "@/components/tienda/SelectorVersion";
import { fuentesMarca } from "@/lib/fuentes-marca";
import { soles } from "@/lib/tienda";
import { getZonesConfig } from "@/lib/zones-config";

export const metadata: Metadata = {
  title: "Tienda | Alma Mala",
  description: "Pisco peruano artesanal de Mala, Cañete. Elige tu botella y pide en la web.",
  robots: { index: false, follow: false },
};

export default function TiendaPage() {
  const zonas = getZonesConfig();

  return (
    <main className={`${fuentesMarca} flex-1 bg-alma-blanco-hueso text-alma-verde-profundo`}>
      <SelectorVersion actual="tienda" />
      <Cabecera enlace={{ href: "#envio", texto: "Envío" }} />

      <section className="relative isolate overflow-hidden">
        <Image
          src="/images/v2/pared.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="sombra-parra -z-10 object-cover object-right-top"
        />
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-4 md:px-8 lg:pb-16 lg:pt-8">
          <Compra tono="claro" titulo="Elige tu pisco" tituloNivel="h1" />
        </div>
      </section>

      <section id="envio" className="scroll-mt-24 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 md:gap-16 md:px-8 md:py-20">
          <div>
            <h2 className="font-serif text-3xl font-bold">Cuánto cuesta el envío</h2>
            <dl className="mt-6 divide-y divide-alma-verde-profundo/15 border-y border-alma-verde-profundo/15">
              {zonas.map((zona) => (
                <div key={zona.id} className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="text-sm leading-relaxed">{zona.description.replace("Distritos: ", "")}</dt>
                  <dd className="whitespace-nowrap font-bold">
                    {zona.price === null ? "Lo coordinamos" : soles(zona.price)}
                  </dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-6 py-3.5">
                <dt className="text-sm leading-relaxed">Recojo en nuestro depósito de Pueblo Libre</dt>
                <dd className="whitespace-nowrap font-bold">Sin costo</dd>
              </div>
            </dl>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold">Cómo se cierra tu pedido</h2>
            <p className="mt-6 leading-relaxed">
              Eliges tus botellas y tu distrito aquí. Al final se abre WhatsApp con el pedido ya escrito, y
              ahí coordinamos contigo el pago y la entrega.
            </p>
            <p className="mt-4 leading-relaxed">
              Si nos devuelves botellas del mismo tamaño, tienes 10% de descuento.{" "}
              <Link
                href="/descuento-botellas-retornables"
                className="font-semibold underline decoration-alma-dorado-oscuro decoration-2 underline-offset-4"
              >
                Cómo funciona
              </Link>
            </p>
          </div>
        </div>
      </section>

      <AvisoLegal />
      <BarraPedido />
    </main>
  );
}
