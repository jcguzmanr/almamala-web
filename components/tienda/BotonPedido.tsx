import Link from "next/link";

/** Llamado principal de la web. Vive en el menú, que siempre queda a la vista. */
export default function BotonPedido() {
  return (
    <Link
      href="/#pedir"
      className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full boton-oro oro-fluido px-3.5 text-sm font-semibold min-[380px]:px-4 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-alma-dorado-claro sm:px-5"
    >
      Arma tu pedido
    </Link>
  );
}
