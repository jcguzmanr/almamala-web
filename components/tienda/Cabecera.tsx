import Image from "next/image";
import Link from "next/link";
import CartButton from "@/components/cart/CartButton";
import { cn } from "@/lib/utils";

type CabeceraProps = {
  sobreFoto?: boolean;
  enlaces: { href: string; texto: string }[];
};

export default function Cabecera({ sobreFoto = false, enlaces }: CabeceraProps) {
  return (
    <header
      className={cn(
        "z-30 text-alma-blanco-hueso",
        sobreFoto ? "absolute inset-x-0 top-0" : "sticky top-0 bg-alma-verde-profundo"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5 md:px-8">
        <Link href="/">
          <Image
            src="/images/v2/logo.webp"
            alt="Alma Mala, ir al inicio"
            width={500}
            height={580}
            priority
            className={cn("w-auto", sobreFoto ? "h-16 md:h-20" : "h-12 md:h-14")}
          />
        </Link>
        <div className="flex items-center gap-4">
          {enlaces.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              className="py-3 text-sm font-semibold hover:text-alma-dorado-claro"
            >
              {enlace.texto}
            </Link>
          ))}
          <CartButton />
        </div>
      </div>
    </header>
  );
}
