"use client";

import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import { soles } from "@/lib/tienda";

/** Barra fija en el celular: con una botella elegida, terminar el pedido queda a un toque. */
export default function BarraPedido() {
  const { getItemCount, getSubtotal } = useCart();
  const unidades = getItemCount();
  if (unidades === 0) return null;

  return (
    <div className="entra vidrio !bg-alma-verde-profundo/95 fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-full py-2 pl-5 pr-2 text-alma-blanco-hueso md:hidden">
      <Link href="/carrito" className="py-2 text-sm leading-tight">
        <span className="block font-semibold tabular-nums">{soles(getSubtotal())}</span>
        <span className="block text-xs opacity-85">
          {unidades} {unidades === 1 ? "botella" : "botellas"}
        </span>
      </Link>
      <Link
        href="/carrito#envio"
        className="boton-oro inline-flex min-h-12 items-center rounded-full px-6 font-semibold active:scale-[0.98]"
      >
        Finalizar pedido
      </Link>
    </div>
  );
}
