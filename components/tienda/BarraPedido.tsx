"use client";

import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import { soles } from "@/lib/tienda";

/** Barra fija en el celular: el pedido siempre a un toque. */
export default function BarraPedido() {
  const { getItemCount, getSubtotal } = useCart();
  const unidades = getItemCount();
  if (unidades === 0) return null;

  return (
    <Link
      href="/carrito"
      className="fixed inset-x-3 bottom-3 z-40 flex min-h-14 items-center justify-between rounded-full bg-alma-verde-profundo px-6 text-alma-blanco-hueso shadow-[0_8px_30px_rgba(6,47,60,0.45)] ring-1 ring-alma-dorado-oscuro/60 md:hidden"
    >
      <span className="text-sm">
        {unidades} {unidades === 1 ? "botella" : "botellas"} · {soles(getSubtotal())}
      </span>
      <span className="font-bold text-alma-dorado-claro">Ver mi pedido</span>
    </Link>
  );
}
