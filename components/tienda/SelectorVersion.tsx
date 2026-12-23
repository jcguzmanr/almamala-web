import Link from "next/link";

/** Solo para comparar las dos propuestas en previews. No aparece en producción. */
export default function SelectorVersion({ actual }: { actual: "tienda" | "valle" }) {
  if (process.env.VERCEL_ENV === "production") return null;

  const versiones = [
    { id: "tienda", href: "/tienda", texto: "A · Tienda directa" },
    { id: "valle", href: "/valle", texto: "B · Visual" },
  ] as const;

  return (
    <nav
      aria-label="Comparar propuestas"
      className="relative z-40 flex justify-center gap-6 bg-alma-negro-carbon text-xs text-alma-blanco-hueso"
    >
      {versiones.map((v) => (
        <Link
          key={v.id}
          href={v.href}
          aria-current={v.id === actual ? "page" : undefined}
          className="py-2.5 opacity-70 aria-[current=page]:font-bold aria-[current=page]:text-alma-dorado-claro aria-[current=page]:opacity-100"
        >
          {v.texto}
        </Link>
      ))}
    </nav>
  );
}
