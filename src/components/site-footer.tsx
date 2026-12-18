import { school } from "@/data/school";
import { LogoMark } from "./illustrations";

export const SiteFooter = () => (
  <footer className="border-t border-line">
    <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-6 md:grid-cols-2">
      <div>
        <div className="flex items-center gap-2.5">
          <LogoMark className="h-9 w-6" />
          <span className="display text-[19px] font-[680] tracking-[-0.01em]">{school.name}</span>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
          {school.kind}
          <br />
          {school.address}, {school.cityLine}
          <br />
          {school.officeHours}
        </p>
      </div>
      <div className="text-[14px] leading-relaxed text-ink-soft md:text-right">
        <p>
          A {school.name} é uma escola fictícia. Esta página é uma demonstração de site institucional feita pela{" "}
          <a
            href="https://caue-peruque.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="relative font-medium text-ink underline underline-offset-4 after:absolute after:inset-x-0 after:-inset-y-3 after:content-['']"
          >
            BM Softwares
          </a>
          . Os pedidos de visita de teste chegam no WhatsApp da BM Softwares, não em uma escola.
        </p>
        <div className="flex flex-wrap gap-x-6 md:justify-end">
          <a href={school.familyPortalUrl} className="inline-flex min-h-11 items-center font-medium text-ink underline underline-offset-4">
            Área da família
          </a>
          <a href="#inicio" className="inline-flex min-h-11 items-center font-medium text-ink underline underline-offset-4">
            Voltar ao topo
          </a>
        </div>
      </div>
    </div>
  </footer>
);
