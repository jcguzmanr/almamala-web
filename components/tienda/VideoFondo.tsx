"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type VideoFondoProps = {
  src: string;
  srcMovil?: string;
  className?: string;
};

/**
 * Video decorativo sobre una foto fija. La foto carga primero; el video solo se
 * descarga si el visitante no pidió menos movimiento ni ahorro de datos.
 */
export default function VideoFondo({ src, srcMovil, className }: VideoFondoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [fuente, setFuente] = useState<string | null>(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const conexion = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || conexion?.saveData) return;

    const vertical = window.matchMedia("(max-aspect-ratio: 1/1)").matches;
    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setFuente(vertical && srcMovil ? srcMovil : src);
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src, srcMovil]);

  return (
    <video
      ref={ref}
      src={fuente ?? undefined}
      autoPlay
      muted
      loop
      playsInline
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setListo(true)}
      className={cn("transition-opacity duration-1000", listo ? "opacity-100" : "opacity-0", className)}
    />
  );
}
