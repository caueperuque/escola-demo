import Link from "next/link";
import { school } from "@/data/school";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-start justify-center px-6">
      <p className="text-[15px] font-medium text-ink-soft">{school.name}</p>
      <h1 className="display mt-2 text-[40px]">Página não encontrada.</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
        O endereço pode ter mudado. Tudo sobre a escola, as turmas e as visitas está na página inicial.
      </p>
      <Link
        href="/"
        className="mt-8 flex h-12 items-center rounded-full bg-accent px-6 text-[16px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
      >
        Ir para a página inicial
      </Link>
    </main>
  );
}
