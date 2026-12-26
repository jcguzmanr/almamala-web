"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { getFormatos, NOTAS_UVA, UVAS, precioDesde, soles, type FormatoId, type UvaId } from "@/lib/tienda";
import { cn } from "@/lib/utils";

type CompraProps = {
  uvaInicial?: UvaId;
  formatoInicial?: FormatoId;
};

/** Alto de cada foto respecto al escenario, para que las tres botellas guarden proporción. */
const ALTO: Record<FormatoId, string> = { "500": "82%", "750": "88%", "4l": "100%" };

const COLUMNAS = "grid-cols-[1fr_1.1fr_1.45fr]";
const FOCO =
  "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-alma-dorado-oscuro";

function Paso({ numero, children }: { numero: number; children: ReactNode }) {
  return (
    <span className="flex items-center gap-3 font-serif text-2xl font-bold lg:text-3xl">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-alma-dorado-claro/70 font-sans text-base font-semibold text-alma-dorado-claro">
        {numero}
      </span>
      {children}
    </span>
  );
}

export default function Compra({ uvaInicial = "Italia", formatoInicial = "750" }: CompraProps) {
  const formatos = useMemo(() => getFormatos(), []);
  const { addItem, getItemCount, getSubtotal } = useCart();
  const [formatoId, setFormatoId] = useState<FormatoId>(formatoInicial);
  const [uva, setUva] = useState<UvaId>(uvaInicial);
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    if (!agregado) return;
    const timer = setTimeout(() => setAgregado(false), 1600);
    return () => clearTimeout(timer);
  }, [agregado]);

  const formato = formatos.find((f) => f.id === formatoId) ?? formatos[0];
  // Quebranta solo existe en 4 L: al cambiar de formato se cae a la primera uva disponible.
  const opcion = formato.opciones.find((o) => o.uva === uva) ?? formato.opciones[0];
  const hayPedido = getItemCount() > 0;

  const agregar = () => {
    addItem({ ...opcion.item, cantidad });
    setAgregado(true);
    setCantidad(1);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
      <fieldset className="min-w-0">
        <legend>
          <Paso numero={1}>Elige tu botella</Paso>
        </legend>
        <div className={cn("mt-5 grid h-[32svh] min-h-[230px] grid-rows-[minmax(0,1fr)] items-end lg:h-[54svh]", COLUMNAS)}>
          {formatos.map((f) => {
            const activo = f.id === formato.id;
            return (
              <label
                key={f.id}
                className="group relative flex h-full min-h-0 cursor-pointer flex-col items-center justify-end"
              >
                <input
                  type="radio"
                  name="formato"
                  className="peer sr-only"
                  checked={activo}
                  onChange={() => setFormatoId(f.id)}
                />
                <span
                  className={cn(
                    "botella-escena relative flex w-full origin-bottom items-end justify-center rounded-lg transition duration-500 ease-out",
                    FOCO,
                    !activo && "scale-[0.9] group-hover:scale-[0.94]"
                  )}
                  style={{ height: ALTO[f.id] }}
                >
                  <Image
                    src={f.foto.src}
                    alt={`Botella Alma Mala de ${f.nombre}, desde ${soles(precioDesde(f))}`}
                    width={f.foto.width}
                    height={f.foto.height}
                    sizes="(min-width: 1024px) 260px, 34vw"
                    className="h-full w-auto max-w-full object-contain object-bottom"
                  />
                </span>
              </label>
            );
          })}
        </div>
        <div className={cn("mt-4 grid gap-1.5 text-center", COLUMNAS)}>
          {formatos.map((f) => (
            <button
              key={f.id}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => setFormatoId(f.id)}
              className={cn(
                "rounded-xl border px-1 py-2 transition-colors",
                f.id === formato.id
                  ? "border-alma-blanco-hueso bg-alma-blanco-hueso text-alma-verde-profundo"
                  : "border-alma-blanco-hueso/25 hover:border-alma-blanco-hueso/60"
              )}
            >
              <span className="block text-sm font-bold sm:text-base">{f.nombre}</span>
              <span className="block text-xs opacity-80 sm:text-sm">desde {soles(precioDesde(f))}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-10">
        <fieldset className="min-w-0">
          <legend>
            <Paso numero={2}>Elige tu pisco</Paso>
          </legend>
          <div className="mt-5 grid gap-2">
            {UVAS.map((u) => {
              const disponible = formato.opciones.find((o) => o.uva === u);
              return (
                <label key={u} className={disponible ? "cursor-pointer" : "cursor-not-allowed"}>
                  <input
                    type="radio"
                    name="uva"
                    className="peer sr-only"
                    disabled={!disponible}
                    checked={u === opcion.uva}
                    onChange={() => setUva(u)}
                  />
                  <span
                    className={cn(
                      "flex min-h-14 items-center justify-between gap-4 rounded-xl border border-alma-blanco-hueso/25 px-4 py-2.5 transition-colors",
                      "peer-checked:border-alma-blanco-hueso peer-checked:bg-alma-blanco-hueso peer-checked:text-alma-verde-profundo",
                      FOCO,
                      disponible ? "hover:border-alma-blanco-hueso/60" : "border-dashed opacity-65"
                    )}
                  >
                    <span>
                      <span className="block font-bold">{u}</span>
                      <span className="block text-sm opacity-85">
                        {disponible ? NOTAS_UVA[u] : "Solo en damajuana de 4 L."}
                      </span>
                    </span>
                    {disponible ? (
                      <span className="shrink-0 font-bold tabular-nums">{soles(disponible.precio)}</span>
                    ) : null}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div role="group" aria-labelledby="paso-cantidad">
          <h3 id="paso-cantidad">
            <Paso numero={3}>Elige cuántas</Paso>
          </h3>
          <div className="mt-5 flex items-stretch gap-3">
            <div className="flex items-center rounded-full border border-alma-blanco-hueso/35">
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
              className={cn(
                "flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 font-semibold active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-alma-dorado-oscuro",
                hayPedido ? "boton-vidrio" : "boton-oro"
              )}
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
          <p className="mt-3 text-sm opacity-85" aria-live="polite">
            Tu elección: {formato.nombre}, {opcion.uva}.
          </p>
          {/* En el celular este paso vive en la barra fija de abajo. */}
          {hayPedido ? (
            <Link
              href="/carrito#envio"
              className="entra boton-oro mt-5 hidden min-h-14 items-center justify-between rounded-full px-7 font-semibold active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-alma-dorado-claro md:flex"
            >
              <span>Finalizar pedido</span>
              <span className="tabular-nums">{soles(getSubtotal())}</span>
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
