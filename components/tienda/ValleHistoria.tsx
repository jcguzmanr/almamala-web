"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";
import { getFormatos, precioDesde, soles, type FormatoId, type UvaId } from "@/lib/tienda";
import Compra from "./Compra";
import EscenaCapas, { type Capa } from "./EscenaCapas";
import Rayos from "./Rayos";
import VideoFondo from "./VideoFondo";

type Capitulo = {
  uva: UvaId;
  imagen: string;
  /** Con capas, `imagen` es solo el fondo ya relleno y encima va cada pieza recortada. */
  capas?: Capa[];
  video?: string;
  frase: string;
  texto: string;
  formato: FormatoId;
  boton: string;
  /** Lado en el que queda libre la imagen para el texto. */
  lado: "izquierda" | "derecha";
};

const CAPITULOS: Capitulo[] = [
  {
    uva: "Italia",
    imagen: "/images/v2/capas/italia-fondo.webp",
    capas: [
      { src: "/images/v2/capas/italia-hojas.webp", x: 1540, y: 0, ancho: 260, alto: 295, sube: 2 },
      {
        src: "/images/v2/capas/italia-racimo.webp",
        x: 936,
        y: 67,
        ancho: 783,
        alto: 1176,
        cuelga: { x: 1468, y: 92, grados: 2.5, crece: 0.08 },
      },
      { src: "/images/v2/capas/italia-rama.webp", x: 1268, y: 0, ancho: 532, alto: 542 },
      { src: "/images/v2/capas/italia-hoja.webp", x: 835, y: 0, ancho: 451, alto: 306, sube: -5.5 },
    ],
    frase: "Huele a fruta antes de probarlo.",
    texto: "Uva aromática. Flores, mango y maracuyá. Se luce en un sour o en un chilcano.",
    formato: "750",
    boton: "Pedir Italia",
    lado: "izquierda",
  },
  {
    uva: "Quebranta",
    imagen: "/images/v2/capas/quebranta-fondo.webp",
    capas: [
      { src: "/images/v2/capas/quebranta-tronco.webp", x: 0, y: 0, ancho: 471, alto: 1350 },
      {
        src: "/images/v2/capas/quebranta-racimo.webp",
        x: 137,
        y: 231,
        ancho: 590,
        alto: 915,
        cuelga: { x: 318, y: 250, grados: -2.5, crece: 0.1 },
      },
    ],
    frase: "Menos perfume, más carácter.",
    texto: "Uva firme, de sabor marcado. Se siente en el cóctel. La servimos en damajuana de 4 L.",
    formato: "4l",
    boton: "Pedir Quebranta",
    lado: "derecha",
  },
  {
    uva: "Mosto Verde",
    imagen: "/images/v2/mosto.webp",
    video: "/videos/mosto.mp4",
    frase: "Para tomarlo despacio.",
    texto: "Se destila antes de que el mosto termine de fermentar. Queda suave y sedoso, para servirlo solo.",
    formato: "750",
    boton: "Pedir Mosto Verde",
    lado: "izquierda",
  },
];

const BASE_BOTON =
  "inline-flex min-h-12 items-center rounded-full px-7 font-semibold active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-alma-dorado-claro";
const BOTON = `boton-oro ${BASE_BOTON}`;
const BOTON_VIDRIO = `boton-vidrio ${BASE_BOTON}`;

export default function ValleHistoria() {
  const hayPedido = useCart().getItemCount() > 0;
  const [seleccion, setSeleccion] = useState<{ uva: UvaId; formato: FormatoId; vez: number }>({
    uva: "Italia",
    formato: "750",
    vez: 0,
  });
  const damajuana = useMemo(() => getFormatos().find((f) => f.id === "4l"), []);

  const pedir = (uva: UvaId, formato: FormatoId) => {
    // `vez` reinicia el selector aunque se repita la misma elección.
    setSeleccion(({ vez }) => ({ uva, formato, vez: vez + 1 }));
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("pedir")?.scrollIntoView({ behavior: suave ? "smooth" : "auto" });
  };

  return (
    <>
      <section className="relative isolate flex h-[100svh] max-h-[1100px] min-h-[620px] flex-col overflow-hidden">
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet="/images/v2/valle-movil.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/v2/valle.webp"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full max-w-none object-cover lg:w-[138%]"
          />
        </picture>
        <VideoFondo
          src="/videos/valle.mp4"
          srcMovil="/videos/valle-movil.mp4"
          className="absolute inset-0 -z-20 h-full w-full max-w-none object-cover lg:w-[138%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-alma-verde-profundo/70 via-transparent to-alma-verde-profundo/80" />

        <div className="mx-auto w-full max-w-6xl px-5 pt-28 text-center md:px-8 lg:absolute lg:inset-x-0 lg:top-1/2 lg:-translate-y-1/2 lg:pt-0 lg:text-left">
          <h1 className="entra font-serif text-[2.6rem] font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            Sabor que <em className="block font-normal text-alma-dorado-claro">deja huella</em>
          </h1>
          <p className="entra mx-auto mt-4 max-w-[26em] text-base [animation-delay:150ms] lg:mx-0 lg:mt-6 lg:max-w-[20em] lg:text-lg">
            Pisco peruano artesanal de Mala, Cañete.
          </p>
          <button
            type="button"
            onClick={() => pedir("Italia", "750")}
            className={cn(BOTON, "entra mt-6 hidden [animation-delay:300ms] lg:inline-flex")}
          >
            Elige tu botella
          </button>
        </div>

        <div className="botella-scroll absolute inset-x-0 bottom-24 flex justify-center lg:bottom-[5%] lg:left-[38%]">
          <Rayos className="absolute bottom-[38%] w-[54svh] max-w-none lg:w-[860px]" />
          <Image
            src="/images/v2/750ML.webp"
            alt="Botella de pisco Alma Mala de 750 ml"
            width={313}
            height={1100}
            priority
            sizes="(min-width: 1024px) 24vw, 45vw"
            className="botella-escena sube relative h-[44svh] max-h-[480px] w-auto lg:h-[78svh] lg:max-h-[860px]"
          />
        </div>

        {/* Con pedido en curso, la barra fija ocupa este lugar en el celular. */}
        <div className={cn("absolute inset-x-0 bottom-7 flex justify-center lg:hidden", hayPedido && "max-md:hidden")}>
          <button type="button" onClick={() => pedir("Italia", "750")} className={BOTON}>
            Elige tu botella
          </button>
        </div>
      </section>

      {CAPITULOS.map((c) => (
        <section
          key={c.uva}
          className="relative isolate flex min-h-[80svh] items-end overflow-hidden bg-[#03161c] lg:h-[74svh] lg:max-h-[760px] lg:min-h-[540px] lg:items-center"
        >
          {c.capas ? (
            <EscenaCapas fondo={c.imagen} capas={c.capas} lado={c.lado === "izquierda" ? "derecha" : "izquierda"} />
          ) : (
            <div className="acerca absolute inset-0 -z-20">
              <Image
                src={c.imagen}
                alt=""
                fill
                sizes="100vw"
                className={cn(
                  "object-cover",
                  c.lado === "izquierda" ? "object-[78%_30%]" : "object-[14%_30%]"
                )}
              />
              {c.video ? (
                <VideoFondo
                  src={c.video}
                  className="absolute inset-0 h-full w-full object-cover object-[78%_30%]"
                />
              ) : null}
            </div>
          )}
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#03161c] via-[#03161c]/45 to-transparent lg:hidden" />

          <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-[42svh] md:px-8 lg:py-16">
            <div className={cn("aparece max-w-md", c.lado === "derecha" && "lg:ml-auto")}>
              <h2 className="font-serif text-5xl font-bold leading-none sm:text-6xl lg:text-8xl">{c.uva}</h2>
              <p className="mt-4 font-serif text-xl italic text-alma-dorado-claro lg:mt-6 lg:text-2xl">
                {c.frase}
              </p>
              <p className="mt-3 leading-relaxed lg:text-lg">{c.texto}</p>
              <button type="button" onClick={() => pedir(c.uva, c.formato)} className={cn(BOTON_VIDRIO, "mt-6 lg:mt-8")}>
                {c.boton}
              </button>
            </div>
          </div>
        </section>
      ))}

      <section className="relative isolate flex h-[100svh] max-h-[1000px] min-h-[640px] items-start overflow-hidden lg:items-center">
        <Image
          src="/images/v2/mesa.webp"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover object-[42%_100%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-alma-verde-profundo/85 via-alma-verde-profundo/10 to-transparent lg:bg-gradient-to-r lg:from-alma-verde-profundo/80 lg:via-alma-verde-profundo/30" />
        {/* La mesa se funde con el color de la sección de pedido, sin corte. */}
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[24%] bg-gradient-to-t from-alma-verde-profundo from-30% to-transparent" />
        <div className="absolute inset-x-0 bottom-[11%] flex justify-center lg:left-[34%]">
          <Image
            src="/images/v2/DAMAJUANA.webp"
            alt="Damajuana de pisco Alma Mala de 4 litros"
            width={496}
            height={1100}
            sizes="(min-width: 1024px) 30vw, 60vw"
            className="botella-escena h-[48svh] max-h-[480px] w-auto brightness-[0.88] sepia-[0.12] lg:h-[70svh] lg:max-h-[700px]"
          />
        </div>
        <div className="mx-auto w-full max-w-6xl px-5 pt-16 md:px-8 lg:pt-0">
          <div className="aparece max-w-md">
            <h2 className="font-serif text-4xl font-bold leading-tight lg:text-6xl">Cuatro litros para la mesa larga</h2>
            <button
              type="button"
              onClick={() => pedir("Italia", "4l")}
              className={cn(BOTON_VIDRIO, "mt-5 lg:mt-8")}
            >
              Damajuana desde {damajuana ? soles(precioDesde(damajuana)) : ""}
            </button>
          </div>
        </div>
      </section>

      <section id="pedir" className="relative isolate scroll-mt-16 overflow-hidden bg-alma-verde-profundo">
        {/* El valle detrás le da algo que mostrar al vidrio; arriba y abajo se funde con el verde. */}
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet="/images/v2/valle-movil.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/v2/valle.webp"
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover max-lg:scale-110 max-lg:blur-lg"
          />
        </picture>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#062F3C_0%,rgba(6,47,60,0.3)_28%,rgba(6,47,60,0.3)_72%,#062F3C_100%)]" />
        <div className="mx-auto max-w-6xl px-3 pb-14 pt-6 sm:px-5 md:px-8 lg:pb-24 lg:pt-12">
          <div className="vidrio rounded-[28px] px-4 pb-7 pt-6 sm:px-7 lg:rounded-[36px] lg:p-12">
            <h2 className="mb-7 font-serif text-4xl font-bold leading-tight lg:mb-10 lg:text-6xl">Arma tu pedido</h2>
            <Compra
              key={seleccion.vez}
              uvaInicial={seleccion.uva}
              formatoInicial={seleccion.formato}
            />
            <p className="mt-10 max-w-xl text-sm leading-relaxed opacity-85">
              Al final se abre WhatsApp con tu pedido escrito. Ahí coordinamos el pago y la
              entrega.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
