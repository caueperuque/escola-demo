"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/school";
import { useCtaVisible } from "@/lib/use-cta-visible";

/**
 * Botão de WhatsApp no canto da tela, a partir de 640 px (no celular quem faz esse papel é a barra de agendar).
 * Some no topo e na seção de visita, onde o contato já está à vista.
 */
export const WhatsAppFloat = () => {
  const visible = useCtaVisible();

  return (
    <a
      href={buildWhatsAppUrl("Olá! Gostaria de saber mais sobre a escola.")}
      target="_blank"
      rel="noreferrer"
      inert={!visible}
      aria-hidden={!visible}
      aria-label="Falar com a escola pelo WhatsApp"
      className={`fixed bottom-6 right-6 z-30 hidden h-14 items-center gap-2 rounded-full bg-accent pl-4 pr-5 text-[16px] font-semibold text-accent-ink shadow-[0_12px_32px_-12px_rgba(0,0,0,0.45)] transition-[opacity,transform] duration-200 hover:opacity-90 motion-reduce:transition-none sm:flex ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      WhatsApp
    </a>
  );
};
