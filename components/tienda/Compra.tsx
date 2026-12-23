"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { getFormatos, NOTAS_UVA, precioDesde, soles, type FormatoId, type UvaId } from "@/lib/tienda";
import { cn } from "@/lib/utils";

type CompraProps = {
  tono: "claro" | "noche";
  titulo: string;
  tituloNivel?: "h1" | "h2";
  uvaInicial?: UvaId;
  formatoInicial?: FormatoId;
};

/** Alto de cada foto respecto al escenario, para que las tres botellas guarden proporción. */
const ALTO: Record<FormatoId, string> = { "500": "78%", "750": "84%", "4l": "96%" };

export default function Compra({
  tono,
  titulo,
  tituloNivel: Titulo = "h2",
  uvaInicial = "Italia",
  formatoInicial = "750",
}: CompraProps) {
  const formatos = useMemo(() => getFormatos(), []);
  const { addItem, getItemCount } = useCart();
  const [formatoId, setFormatoId] = useState<FormatoId>(formatoInicial);
  const [uva, setUva] = useState<UvaId>(uvaInicial);
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  useEffect(() => setUva(uvaInicial), [uvaInicial]);
  useEffect(() => setFormatoId(formatoInicial), [formatoInicial]);

  useEffect(() => {
    if (!agregado) return;
    const timer = setTimeout(() => setAgregado(false), 1600);
    return () => clearTimeout(timer);
  }, [agregado]);

  const formato = formatos.find((f) => f.id === formatoId) ?? formatos[0];
  // Quebranta solo existe en 4 L: al cambiar de formato se cae a la primera uva disponible.
  const opcion = formato.opciones.find((o) => o.uva === uva) ?? formato.opciones[0];
  const noche = tono === "noche";
  const hayPedido = getItemCount() > 0;

  const agregar = () => {
    addItem({ ...opcion.item, cantidad });
    setAgregado(true);
    setCantidad(1);
  };

  return (
    <div className="grid items-end gap-5 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
      <fieldset className="min-w-0">
        <legend className="sr-only">Formato</legend>
        <div className="grid h-[36svh] min-h-[250px] grid-cols-[1fr_1.1fr_1.45fr] grid-rows-[minmax(0,1fr)] items-end lg:h-[62svh]">
          {formatos.map((f) => {
            const activo = f.id === formato.id;
            return (
              <label
                key={f.id}
                className="group relative flex h-full min-h-0 cursor-pointer flex-col items-center justify-end"
              >
                <input
                  type="radio"
                  name={`formato-${tono}`}
                  className="peer sr-only"
                  checked={activo}
                  onChange={() => setFormatoId(f.id)}
                />
                <span
                  className={cn(
                    "botella-escena relative flex w-full origin-bottom items-end justify-center transition duration-500 ease-out",
                    !activo && "scale-[0.86] group-hover:scale-[0.9]"
                  )}
                  style={{ height: ALTO[f.id] }}
                >
                  <Image
                    src={f.foto.src}
                    alt={`Botella Alma Mala de ${f.nombre}`}
                    width={f.foto.width}
                    height={f.foto.height}
                    priority={!noche}
                    sizes="(min-width: 1024px) 260px, 34vw"
                    className="h-full w-auto max-w-full object-contain object-bottom"
                  />
                </span>
              </label>
            );
          })}
        </div>
        <div className="mt-3 grid grid-cols-[1fr_1.1fr_1.45fr] text-center">
          {formatos.map((f) => {
            const activo = f.id === formato.id;
            return (
              <button
                key={f.id}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                onClick={() => setFormatoId(f.id)}
                className={cn(
                  "border-t-2 px-1 pt-2 transition-colors",
                  activo
                    ? "border-alma-dorado-oscuro"
                    : noche
                      ? "border-alma-blanco-hueso/20"
                      : "border-alma-verde-profundo/15"
                )}
              >
                <span className="block text-sm font-bold sm:text-base">{f.nombre}</span>
                <span className="block text-xs opacity-75 sm:text-sm">desde {soles(precioDesde(f))}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="lg:pb-2">
        <Titulo className="font-serif text-[1.75rem] font-bold leading-tight sm:text-4xl lg:text-5xl">
          {titulo}
        </Titulo>
        <p className="mt-1 text-sm opacity-80 lg:mt-3 lg:text-base">
          {formato.nombre}. {formato.detalle}.
        </p>

        <fieldset className="mt-4 lg:mt-7">
          <legend className="sr-only">Uva</legend>
          <div className="flex flex-wrap gap-2">
            {formato.opciones.map((o) => (
              <label key={o.uva} className="cursor-pointer">
                <input
                  type="radio"
                  name={`uva-${tono}`}
                  className="peer sr-only"
                  checked={o.uva === opcion.uva}
                  onChange={() => setUva(o.uva)}
                />
                <span
                  className={cn(
                    "flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors",
                    "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-alma-dorado-oscuro",
                    noche
                      ? "border-alma-blanco-hueso/35 peer-checked:border-alma-blanco-hueso peer-checked:bg-alma-blanco-hueso peer-checked:text-alma-verde-profundo"
                      : "border-alma-verde-profundo/30 peer-checked:border-alma-verde-profundo peer-checked:bg-alma-verde-profundo peer-checked:text-alma-blanco-hueso"
                  )}
                >
                  {o.uva}
                </span>
              </label>
            ))}
          </div>
          <p className="mt-2.5 min-h-5 text-sm opacity-85" aria-live="polite">
            {NOTAS_UVA[opcion.uva]}
          </p>
        </fieldset>

        <div className="mt-4 flex items-stretch gap-3 lg:mt-7">
          <div
            className={cn(
              "flex items-center rounded-full border",
              noche ? "border-alma-blanco-hueso/35" : "border-alma-verde-profundo/30"
            )}
          >
            <button
              type="button"
              aria-label="Quitar una"
              disabled={cantidad === 1}
              onClick={() => setCantidad((n) => Math.max(1, n - 1))}
              className="flex h-12 w-11 items-center justify-center disabled:opacity-35"
            >
              <Minus size={16} />
            </button>
            <span className="w-5 text-center font-bold tabular-nums" aria-live="polite">
              {cantidad}
            </span>
            <button
              type="button"
              aria-label="Sumar una"
              onClick={() => setCantidad((n) => n + 1)}
              className="flex h-12 w-11 items-center justify-center"
            >
              <Plus size={16} />
            </button>
          </div>
          <button
            type="button"
            onClick={agregar}
            className="flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-alma-dorado-oscuro px-5 font-bold text-alma-negro-carbon transition hover:bg-alma-dorado-claro active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-alma-dorado-oscuro"
          >
            {agregado ? (
              <>
                <Check size={18} /> Agregado
              </>
            ) : (
              <>Agregar por {soles(opcion.precio * cantidad)}</>
            )}
          </button>
        </div>
        {hayPedido ? (
          <Link
            href="/carrito"
            className="mt-4 hidden text-sm font-semibold underline md:inline-block decoration-alma-dorado-oscuro decoration-2 underline-offset-4"
          >
            Ver mi pedido
          </Link>
        ) : null}
      </div>
    </div>
  );
}
