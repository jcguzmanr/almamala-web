"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Tamaño de las fotos originales: las capas se ubican en estas coordenadas. */
const LIENZO = { ancho: 1800, alto: 1350 };

export type Capa = {
  src: string;
  x: number;
  y: number;
  ancho: number;
  alto: number;
  /**
   * Cuánto se separa del ritmo de la página, en % del alto de la escena.
   * Negativo: está más cerca y pasa más rápido. Positivo: está más lejos.
   */
  sube?: number;
  /** El racimo cuelga: se mece y crece desde el punto donde nace su tallo. */
  cuelga?: { x: number; y: number; grados: number; crece: number };
};

type EscenaCapasProps = {
  fondo: string;
  capas: Capa[];
  lado: "izquierda" | "derecha";
};

const pct = (n: number, total: number) => `${(n / total) * 100}%`;

/**
 * Foto separada en capas. Cada una se mueve a su propia velocidad con el scroll.
 * Lo que se toca (tallo y rama) comparte eje, para que la unión nunca se abra.
 */
export default function EscenaCapas({ fondo, capas, lado }: EscenaCapasProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const escena = ref.current;
    if (!escena || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cuadro = 0;
    const mover = () => {
      cuadro = 0;
      const { top, height } = escena.getBoundingClientRect();
      const alto = window.innerHeight;
      // -1 al asomar por abajo, 0 al centro de la pantalla, 1 al salir por arriba.
      const avance = (alto / 2 - (top + height / 2)) / ((alto + height) / 2);
      escena.style.setProperty("--avance", Math.max(-1, Math.min(1, avance)).toFixed(4));
    };
    const pedirCuadro = () => {
      if (!cuadro) cuadro = requestAnimationFrame(mover);
    };

    const observer = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        window.addEventListener("scroll", pedirCuadro, { passive: true });
        window.addEventListener("resize", pedirCuadro);
      } else {
        window.removeEventListener("scroll", pedirCuadro);
        window.removeEventListener("resize", pedirCuadro);
      }
      pedirCuadro();
    });
    observer.observe(escena);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", pedirCuadro);
      window.removeEventListener("resize", pedirCuadro);
      cancelAnimationFrame(cuadro);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden [--avance:0]">
      <div className="capa-fondo absolute inset-x-0 -inset-y-[12%]">
        <Image
          src={fondo}
          alt=""
          fill
          sizes="100vw"
          className={cn("object-cover", lado === "derecha" ? "object-right" : "object-left")}
        />
      </div>
      <div
        className={cn(
          "absolute -top-[7%] aspect-[4/3] h-[62%] max-lg:[mask-image:linear-gradient(#000_80%,transparent)] lg:h-[108%]",
          lado === "derecha" ? "-right-[4%] lg:right-0" : "-left-[4%] lg:left-0"
        )}
      >
        {capas.map((c) => (
          <Image
            key={c.src}
            src={c.src}
            alt=""
            width={c.ancho}
            height={c.alto}
            sizes={`(min-width: 1024px) ${Math.round((c.ancho / LIENZO.ancho) * 75)}vw, ${Math.round((c.ancho / LIENZO.ancho) * 150)}vw`}
            className={cn("absolute max-w-none", c.cuelga ? "capa-cuelga" : "capa")}
            style={
              {
                left: pct(c.x, LIENZO.ancho),
                top: pct(c.y, LIENZO.alto),
                width: pct(c.ancho, LIENZO.ancho),
                height: pct(c.alto, LIENZO.alto),
                "--sube": `${((c.sube ?? 0) * LIENZO.alto) / c.alto}%`,
                ...(c.cuelga && {
                  transformOrigin: `${pct(c.cuelga.x - c.x, c.ancho)} ${pct(c.cuelga.y - c.y, c.alto)}`,
                  "--grados": `${c.cuelga.grados}deg`,
                  "--crece": c.cuelga.crece,
                }),
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
