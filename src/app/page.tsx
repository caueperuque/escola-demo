import { MobileCta } from "@/components/mobile-cta";
import { Routine } from "@/components/routine";
import { Family, Groups, Hero, Method, Questions, Spaces } from "@/components/sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Visit } from "@/components/visit";
import { WhatsAppFloat } from "@/components/whatsapp-float";

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-full bg-accent px-5 py-3 font-semibold text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        <Hero />
        <Method />
        <Groups />
        <Routine />
        <Spaces />
        <Family />
        <Questions />
        <Visit />
      </main>
      <SiteFooter />
      <MobileCta />
      <WhatsAppFloat />
    </>
  );
}
