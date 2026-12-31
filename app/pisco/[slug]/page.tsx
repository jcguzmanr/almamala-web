import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DatosEstructurados from "@/components/seo/DatosEstructurados";
import AvisoLegal from "@/components/tienda/AvisoLegal";
import BarraPedido from "@/components/tienda/BarraPedido";
import Cabecera from "@/components/tienda/Cabecera";
import Compra from "@/components/tienda/Compra";
import { datosProducto, datosTienda, getCatalogo, getEnvios, getProductoPorSlug } from "@/lib/catalogo";
import { fuentesMarca } from "@/lib/fuentes-marca";
import { soles } from "@/lib/tienda";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getCatalogo().map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const producto = getProductoPorSlug(params.slug);
  if (!producto) return {};
  const title = `${producto.nombre} | ${soles(producto.precio)}`;
  return {
    title,
    description: producto.descripcion,
    openGraph: {
      title,
      description: producto.descripcion,
      images: [{ url: producto.imagen, width: 900, height: 1192, alt: producto.nombre }],
    },
    twitter: { card: "summary_large_image", title, description: producto.descripcion, images: [producto.imagen] },
  };
}

export default function ProductoPage({ params }: Props) {
  const producto = getProductoPorSlug(params.slug);
  if (!producto) notFound();

  return (
    <main className={`${fuentesMarca} flex-1 bg-alma-verde-profundo text-alma-blanco-hueso`}>
      <DatosEstructurados datos={datosTienda()} />
      <DatosEstructurados datos={datosProducto(producto)} />
      <Cabecera conPedido enlaces={[{ href: "/marca", texto: "La marca" }]} />
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-8 md:px-8 lg:pb-24 lg:pt-14">
        <h1 className="font-serif text-4xl font-bold leading-tight lg:text-6xl">{producto.nombre}</h1>
        <p className="mt-4 max-w-2xl leading-relaxed lg:text-lg">{producto.descripcion}</p>
        <p className="mt-3 text-2xl font-bold tabular-nums text-alma-dorado-claro">
          {soles(producto.precio)}
          {producto.disponible ? null : <span className="ml-3 text-base">Agotado por ahora</span>}
        </p>
        <div className="mt-10">
          <Compra uvaInicial={producto.uva} formatoInicial={producto.formato} />
        </div>
        <section className="mt-12 max-w-2xl text-sm leading-relaxed">
          <h2 className="font-serif text-2xl font-bold">Entrega</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 opacity-90">
            {getEnvios().map((envio) => (
              <li key={envio}>{envio}</li>
            ))}
          </ul>
          <p className="mt-4 opacity-90">
            Al final se abre WhatsApp con tu pedido escrito. Ahí coordinamos el pago y la entrega.
          </p>
        </section>
      </div>
      <AvisoLegal />
      <BarraPedido />
    </main>
  );
}
