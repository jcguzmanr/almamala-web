"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import CartButton from "@/components/cart/CartButton";
import { cn } from "@/lib/utils";
import BotonPedido from "./BotonPedido";

type CabeceraProps = {
  /** Empieza transparente sobre la foto y toma color al bajar. */
  sobreFoto?: boolean;
  conPedido?: boolean;
  enlaces: { href: string; texto: string }[];
};

export default function Cabecera({ sobreFoto = false, conPedido = false, enlaces }: CabeceraProps) {
  const [bajo, setBajo] = useState(false);

  useEffect(() => {
    if (!sobreFoto) return;
    const revisar = () => setBajo(window.scrollY > 40);
    revisar();
    window.addEventListener("scroll", revisar, { passive: true });
    return () => window.removeEventListener("scroll", revisar);
  }, [sobreFoto]);

  const transparente = sobreFoto && !bajo;

  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-30 text-alma-blanco-hueso transition-[background-color,box-shadow] duration-300",
        sobreFoto ? "fixed" : "sticky",
        !transparente &&
          "bg-alma-verde-profundo/90 shadow-[inset_0_-1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl backdrop-saturate-150"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-5 md:px-8">
        <Link href="/">
          <Image
            src="/images/v2/logo.webp"
            alt="Alma Mala, ir al inicio"
            width={500}
            height={580}
            priority
            className={cn(
              "w-auto transition-[height] duration-300",
              transparente ? "h-16 md:h-20" : "h-12 md:h-14"
            )}
          />
        </Link>
        <div className="flex items-center gap-2 min-[380px]:gap-3 sm:gap-4">
          {enlaces.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              className="whitespace-nowrap py-3 text-sm font-semibold hover:text-alma-dorado-claro"
            >
              {enlace.texto}
            </Link>
          ))}
          {conPedido ? <BotonPedido /> : null}
          <CartButton />
        </div>
      </div>
    </header>
  );
}
