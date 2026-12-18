"use client";

import { useCtaVisible } from "@/lib/use-cta-visible";

/**
 * Barra de "Agendar uma visita" no pé da tela do celular (abaixo de 640 px, onde o cabeçalho não tem o botão).
 * Aparece depois que o botão do topo sai da tela e some quando a seção de visita chega,
 * para não cobrir o formulário nem o rodapé.
 */
export const MobileCta = () => {
  const visible = useCtaVisible();

  return (
    <div
      inert={!visible}
      aria-hidden={!visible}
      className={`bar fixed inset-x-0 bottom-0 z-30 border-t border-line/70 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 transition-transform duration-200 motion-reduce:transition-none sm:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a
        href="#visita"
        className="flex h-12 items-center justify-center rounded-full bg-accent text-[16px] font-semibold text-accent-ink"
      >
        Agendar uma visita
      </a>
    </div>
  );
};
