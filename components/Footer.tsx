"use client";

import Link from "next/link";
import { getWhatsAppDisplayNumber, getWhatsAppNumber } from "@/lib/app-config";
import { fuentesMarca } from "@/lib/fuentes-marca";
import { estaOculta } from "@/lib/paginas-ocultas";

export default function Footer() {
  const contacto = [
    { titulo: "Dirección depósito", valor: "Av. Simón Bolívar 1095, Pueblo Libre, Lima" },
    { titulo: "Horario", valor: "Lunes a viernes, 10 AM a 8 PM" },
    {
      titulo: "WhatsApp pedidos",
      valor: (
        <a
          href={`https://wa.me/${getWhatsAppNumber()}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 transition-colors hover:text-alma-dorado-claro"
        >
          <span>{getWhatsAppDisplayNumber()}</span>
          <svg
            className="h-5 w-5 shrink-0 text-alma-dorado-claro"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </a>
      ),
    },
  ];

  return (
    <footer className={`${fuentesMarca} mt-auto`}>
      {/* Contacto: nace del mismo verde del aviso legal y vuelve a él, sin cortes. */}
      <div className="bg-[radial-gradient(55%_50%_at_50%_50%,rgba(214,170,76,0.16),transparent),linear-gradient(180deg,#062F3C_0%,#1A4B4B_50%,#062F3C_100%)] py-6 md:py-14">
        <dl className="mx-auto max-w-6xl divide-y divide-alma-dorado-claro/20 px-5 md:grid md:grid-cols-3 md:divide-x md:divide-y-0 md:px-8">
          {contacto.map((dato) => (
            <div key={dato.titulo} className="py-4 md:px-8 md:py-1 md:first:pl-0 md:last:pr-0">
              <dt className="text-sm font-medium text-alma-dorado-claro">{dato.titulo}</dt>
              <dd className="mt-1 font-serif text-xl lining-nums leading-snug [text-wrap:balance] text-alma-blanco-hueso md:mt-2 md:text-2xl">
                {dato.valor}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Sección principal con enlaces */}
      <div className="bg-alma-verde-profundo py-12">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-flow-col md:auto-cols-fr">
            {/* Asistencia al Cliente */}
            <div>
              <h3 className="text-alma-dorado-claro font-bold text-lg mb-4">
                ASISTENCIA AL CLIENTE
              </h3>
              <ul className="space-y-2">
                {estaOculta("terminos-y-condiciones") ? null : (
                  <li>
                    <Link
                      href="/terminos-y-condiciones"
                      className="text-alma-dorado-oscuro/90 hover:text-alma-dorado-claro transition-colors text-sm"
                    >
                      Términos y Condiciones
                    </Link>
                  </li>
                )}
                <li>
                  <Link
                    href="/politica"
                    className="text-alma-dorado-oscuro/90 hover:text-alma-dorado-claro transition-colors text-sm"
                  >
                    Política de Privacidad
                  </Link>
                </li>
                {estaOculta("diversidad") ? null : (
                  <li>
                    <Link
                      href="/diversidad"
                      className="text-alma-dorado-oscuro/90 hover:text-alma-dorado-claro transition-colors text-sm"
                    >
                      Diversidad
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            {/* Sostenibilidad */}
            {estaOculta("descuento-botellas-retornables") ? null : (
              <div>
                <h3 className="text-alma-dorado-claro font-bold text-lg mb-4">SOSTENIBILIDAD</h3>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/descuento-botellas-retornables"
                      className="text-alma-dorado-oscuro/90 hover:text-alma-dorado-claro transition-colors text-sm"
                    >
                      Descuento por Botellas Retornables
                    </Link>
                  </li>
                </ul>
              </div>
            )}

            {/* Acerca de */}
            <div>
              <h3 className="text-alma-dorado-claro font-bold text-lg mb-4">ACERCA DE</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/marca"
                    className="text-alma-dorado-oscuro/90 hover:text-alma-dorado-claro transition-colors text-sm"
                  >
                    La marca
                  </Link>
                </li>
                <li>
                  <Link
                    href="/acerca-de"
                    className="text-alma-dorado-oscuro/90 hover:text-alma-dorado-claro transition-colors text-sm"
                  >
                    Acerca de Alma Mala
                  </Link>
                </li>
                {estaOculta("preguntas-frecuentes") ? null : (
                  <li>
                    <Link
                      href="/preguntas-frecuentes"
                      className="text-alma-dorado-oscuro/90 hover:text-alma-dorado-claro transition-colors text-sm"
                    >
                      Preguntas Frecuentes
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            {/* Libro de Reclamaciones */}
            <div>
              <h3 className="text-alma-dorado-claro font-bold text-lg mb-4">
                📋
              </h3>
              <Link
                href="/libro-reclamaciones"
                className="text-alma-dorado-oscuro/90 hover:text-alma-dorado-claro transition-colors text-sm inline-block"
              >
                Libro de Reclamaciones
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Sección de copyright */}
      <div className="bg-alma-verde-profundo border-t border-alma-dorado-oscuro/20 py-4">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-alma-dorado-oscuro/80">
            <p>© {new Date().getFullYear()} Todos los derechos reservados. - Alma Mala</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

