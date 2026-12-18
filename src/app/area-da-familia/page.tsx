import type { Metadata } from "next";
import Link from "next/link";
import { school } from "@/data/school";

export const metadata: Metadata = {
  title: `Área da família · ${school.name}`,
  description: "Na escola real, este link leva ao portal ou à agenda digital que as famílias já usam.",
  robots: { index: false },
};

export default function FamilyArea() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col items-start justify-center px-6 py-16">
      <p className="text-[15px] font-medium text-ink-soft">{school.name}</p>
      <h1 className="display mt-2 text-[40px]">Área da família</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
        Esta é uma demonstração. No site de uma escola real, este link leva direto ao portal ou à agenda digital que as
        famílias já usam para ver comunicados, cardápio, fotos do dia e boletos.
      </p>
      <Link
        href="/"
        className="mt-8 flex h-12 items-center rounded-full bg-accent px-6 text-[16px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
      >
        Voltar para a página da escola
      </Link>
    </main>
  );
}
