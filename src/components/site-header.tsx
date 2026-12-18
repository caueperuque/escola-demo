"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { school } from "@/data/school";
import { LogoMark } from "./illustrations";
import { ThemeToggle } from "./theme-toggle";

export const sections = [
  { id: "metodo", label: "Método" },
  { id: "turmas", label: "Turmas" },
  { id: "rotina", label: "Rotina" },
  { id: "espaco", label: "Espaço" },
  { id: "familia", label: "Família" },
  { id: "duvidas", label: "Dúvidas" },
];

export const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector("a")?.focus();

    const close = (returnFocus: boolean) => {
      setOpen(false);
      if (returnFocus) buttonRef.current?.focus();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
    };
    // Fecha ao tocar fora do menu (o próprio botão cuida do clique nele).
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) close(false);
    };
    // Telas largas não têm o menu: fecha se a pessoa girar o tablet.
    const media = window.matchMedia("(min-width: 1024px)");
    const onMedia = () => media.matches && close(false);

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    media.addEventListener("change", onMedia);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      media.removeEventListener("change", onMedia);
    };
  }, [open]);

  return (
    <header className="bar sticky top-0 z-40 border-b border-line/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
        <a href="#inicio" className="-ml-1 flex min-h-11 items-center gap-2.5 rounded-xl px-1" aria-label={`${school.name}, início`}>
          <LogoMark className="h-9 w-6" />
          <span className="display text-[19px] font-[680] tracking-[-0.01em]">{school.name}</span>
        </a>

        <nav aria-label="Seções" className="ml-auto hidden lg:block">
          <ul className="flex items-center">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="flex h-11 items-center rounded-full px-3.5 text-[15px] font-medium text-ink-soft transition-colors hover:bg-wash hover:text-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-2">
          <Link
            href={school.familyPortalUrl}
            className="hidden h-11 items-center gap-1 rounded-full px-3 text-[15px] font-medium text-ink-soft transition-colors hover:bg-wash hover:text-ink xl:flex"
          >
            Área da família
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <ThemeToggle />
          <a
            href="#visita"
            className="hidden h-11 items-center rounded-full bg-accent px-5 text-[15px] font-semibold text-accent-ink transition-opacity hover:opacity-90 sm:flex"
          >
            Agendar visita
          </a>
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-celular"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-wash lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="menu-celular"
        ref={panelRef}
        hidden={!open}
        className="border-t border-line/70 lg:hidden"
      >
        <nav aria-label="Seções" className="mx-auto max-w-6xl px-4 pb-4 pt-2 sm:px-6">
          <ul>
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center rounded-xl px-3 text-[17px] font-medium hover:bg-wash"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <Link
            href={school.familyPortalUrl}
            onClick={() => setOpen(false)}
            className="flex h-12 items-center gap-1 rounded-xl px-3 text-[17px] font-medium text-ink-soft hover:bg-wash"
          >
            Área da família
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href="#visita"
            onClick={() => setOpen(false)}
            className="mt-3 flex h-12 items-center justify-center rounded-full bg-accent text-[16px] font-semibold text-accent-ink sm:hidden"
          >
            Agendar visita
          </a>
        </nav>
      </div>
    </header>
  );
};
