import { CalendarDays, ChevronDown, Eye, MapPin, MessagesSquare, UsersRound } from "lucide-react";
import { groups, questions, school } from "@/data/school";
import { Finder } from "./finder";
import { HeroScene, PillarIcon, SpaceScene, type SceneKind } from "./illustrations";

const Container = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto max-w-6xl px-5 sm:px-6 ${className}`}>{children}</div>
);

const SectionTitle = ({ id, title, lead }: { id: string; title: string; lead?: string }) => (
  <div className="max-w-2xl">
    <h2 id={`${id}-titulo`} className="display text-[34px] sm:text-[44px]">
      {title}
    </h2>
    {lead && <p className="mt-4 text-[17px] leading-relaxed text-ink-soft sm:text-[19px]">{lead}</p>}
  </div>
);

export const Hero = () => (
  <section id="inicio" aria-labelledby="inicio-titulo" className="overflow-hidden">
    <Container className="grid items-center gap-6 pb-14 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-16">
      <div className="lg:col-span-7">
        <a
          href="#visita"
          className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-wash px-4 text-[15px] font-semibold text-accent transition-colors hover:bg-line/60"
        >
          <span className="size-2 rounded-full bg-leaf" aria-hidden="true" />
          Matrículas {school.enrollmentYear} abertas
        </a>
        <p className="flex items-center gap-1.5 text-[15px] font-medium text-ink-soft">
          <MapPin className="size-4 shrink-0" aria-hidden="true" />
          {school.kind} em {school.city}
        </p>
        <h1 id="inicio-titulo" className="display mt-4 text-[44px] sm:text-[64px] lg:text-[76px]">
          Aqui a criança aprende fazendo, no ritmo dela.
        </h1>
        <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-ink-soft sm:text-[20px]">
          Dos primeiros meses aos 9 anos, com turmas pequenas, ambientes preparados e educadoras formadas no método
          Montessori.
        </p>
        <div id="cta-topo" className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#visita"
            className="flex h-13 items-center justify-center rounded-full bg-accent px-7 text-[17px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            Agendar uma visita
          </a>
          <a
            href="#metodo"
            className="flex h-13 items-center justify-center rounded-full border border-field px-7 text-[17px] font-semibold transition-colors hover:bg-wash"
          >
            Como é o método
          </a>
        </div>
      </div>
      <div className="mx-auto h-[280px] w-full max-w-[360px] sm:h-[380px] sm:max-w-[420px] lg:col-span-5 lg:h-[520px] lg:max-w-none">
        <HeroScene />
      </div>
    </Container>

    <Container>
      <dl className="grid gap-y-5 border-t border-line pb-14 pt-8 sm:grid-cols-3 sm:gap-x-8 lg:pb-20">
        {[
          ["Idades", "Dos primeiros meses aos 9 anos"],
          ["Em cada ambiente", "Duas educadoras, turmas de até 24"],
          ["Períodos", "Manhã, tarde ou integral"],
        ].map(([term, value]) => (
          <div key={term}>
            <dt className="text-[15px] text-ink-soft">{term}</dt>
            <dd className="display mt-1 text-[22px] font-[600] tracking-[-0.015em]">{value}</dd>
          </div>
        ))}
      </dl>
    </Container>
  </section>
);

const pillars = [
  {
    icon: "shelf",
    title: "Ambiente preparado",
    text: "Móveis na altura da criança e materiais à vista, ao alcance das mãos. Tudo tem um lugar, e cada um sabe onde guardar o que usou.",
  },
  {
    icon: "rug",
    title: "Liberdade com limites",
    text: "A criança escolhe o que fazer e por quanto tempo, desde que cuide do material, dos colegas e do espaço.",
  },
  {
    icon: "cubes",
    title: "Idades misturadas",
    text: "Cada ambiente reúne crianças de idades diferentes. Os menores aprendem observando os maiores, e os maiores firmam o que sabem ao ajudar.",
  },
  {
    icon: "beads",
    title: "Do concreto ao abstrato",
    text: "Contas douradas, barras numéricas, letras de lixa. A criança entende com as mãos antes de levar a ideia para o caderno.",
  },
] as const;

export const Method = () => (
  <section id="metodo" aria-labelledby="metodo-titulo" className="bg-wash py-16 sm:py-24">
    <Container>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionTitle
            id="metodo"
            title="O que muda numa escola montessoriana"
            lead="A educadora não fica à frente da sala dando a mesma aula para todos. Ela observa cada criança, apresenta o material certo na hora certa e depois sai da frente."
          />
          <figure className="mt-10 border-l-4 border-bead pl-5">
            <blockquote className="display text-[28px] font-[560] leading-tight sm:text-[32px]">
              “Ajude-me a fazer sozinho.”
            </blockquote>
            <figcaption className="mt-2 text-[15px] text-ink-soft">
              Pedido da criança, como resumia Maria Montessori
            </figcaption>
          </figure>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
          {pillars.map(({ icon, title, text }) => (
            <li key={title} className="border-t border-line py-7">
              <PillarIcon kind={icon} />
              <h3 className="mt-4 text-[20px] font-semibold">{title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  </section>
);

const RULER_MIN = 0;
const RULER_MAX = 9;
const pct = (age: number) => ((age - RULER_MIN) / (RULER_MAX - RULER_MIN)) * 100;

export const Groups = () => (
  <section id="turmas" aria-labelledby="turmas-titulo" className="py-16 sm:py-24">
    <Container>
      <SectionTitle
        id="turmas"
        title="Quatro ambientes, do bebê aos 9 anos"
        lead="Cada ambiente acompanha uma fase do desenvolvimento. A criança fica nele por todo o ciclo: chega como a menor e termina como a que ajuda os novos."
      />

      {/* Régua de idades, desenhada como as barras numéricas */}
      <figure className="mt-12">
        <div className="relative" role="img" aria-label={`Régua de idades: ${groups.map(({ name, ages }) => `${name}, ${ages.toLowerCase()}`).join("; ")}.`}>
          <div className="space-y-5">
            {groups.map((group, row) => (
              <div key={group.id} className="relative h-12">
                <div
                  className="absolute top-0 whitespace-nowrap text-[14px] font-semibold sm:text-[15px]"
                  // A última turma termina na borda: o nome se alinha pelo fim da barra para não sair da tela.
                  style={group.to >= RULER_MAX ? { right: 0 } : { left: `${pct(group.from)}%` }}
                >
                  {group.name}
                </div>
                <div
                  className="absolute bottom-0 flex h-4 overflow-hidden rounded-[3px]"
                  style={{ left: `${pct(group.from)}%`, width: `${pct(group.to) - pct(group.from)}%` }}
                >
                  {Array.from({ length: Math.ceil(group.to - group.from) }, (_, i) => (
                    <span
                      key={i}
                      className="h-full flex-1"
                      style={{ background: (i + row) % 2 === 0 ? "var(--rod-red)" : "var(--rod-blue)" }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="relative mt-4 h-8 border-t border-field" aria-hidden="true">
            {Array.from({ length: RULER_MAX - RULER_MIN + 1 }, (_, i) => i + RULER_MIN).map((age) => (
              <span
                key={age}
                className="absolute top-0 -translate-x-1/2 pt-1.5 text-[13px] tabular-nums text-ink-soft before:absolute before:-top-px before:left-1/2 before:h-2 before:w-px before:bg-field"
                style={{ left: `${pct(age)}%` }}
              >
                {age}
              </span>
            ))}
          </div>
        </div>
        <figcaption className="text-[14px] text-ink-soft">Idade em anos</figcaption>
      </figure>

      <ul className="mt-14 grid gap-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
        {groups.map((group) => (
          <li key={group.id} className="flex flex-col">
            <h3 className="display text-[26px] font-[620]">{group.name}</h3>
            <p className="mt-1 text-[16px] font-medium text-accent">{group.ages}</p>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">{group.summary}</p>
            <ul className="mt-5 space-y-2.5 text-[15px] leading-snug">
              {group.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-bead" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-5 text-[15px] text-ink-soft">
              <span className="font-semibold text-ink">Períodos:</span> {group.periods}
            </p>
          </li>
        ))}
      </ul>
      <Finder />
    </Container>
  </section>
);

const spaces: { kind: SceneKind; title: string; text: string; stat: string }[] = [
  { kind: "pratica", title: "Vida prática", text: "Jarras, panos e utensílios de verdade, no tamanho da criança.", stat: "4 salas preparadas" },
  { kind: "leitura", title: "Cantinho de leitura", text: "Livros de frente para a criança escolher pela capa.", stat: "1.200 livros" },
  { kind: "horta", title: "Horta e área externa", text: "Canteiros que as turmas plantam, regam e colhem.", stat: "800 m² ao ar livre" },
  { kind: "atelie", title: "Ateliê", text: "Cavalete, tinta e argila sempre disponíveis.", stat: "Aberto todos os dias" },
];

export const Spaces = () => (
  <section id="espaco" aria-labelledby="espaco-titulo" className="bg-wash py-16 sm:py-24">
    <Container>
      <SectionTitle
        id="espaco"
        title="Ambientes pensados para a criança"
        lead="Cada sala tem áreas de linguagem, matemática, vida prática e sensorial. Fora delas, horta, parque e ateliê."
      />
      <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {spaces.map(({ kind, title, text, stat }) => (
          <li key={kind}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <SpaceScene kind={kind} />
            </div>
            <p className="mt-4 text-[14px] font-semibold text-accent">{stat}</p>
            <h3 className="mt-1 text-[18px] font-semibold">{title}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-[14px] text-ink-soft">
        Ilustrações e números da demonstração. No site da escola, entram as fotos e os dados reais dos ambientes.
      </p>
    </Container>
  </section>
);

const familyWays = [
  {
    icon: UsersRound,
    title: "Reuniões individuais",
    text: "Duas por ano com a educadora de referência, além do relatório de acompanhamento a cada semestre.",
  },
  {
    icon: CalendarDays,
    title: "Encontros de famílias",
    text: "Uma vez por mês, conversas com a coordenação sobre desenvolvimento infantil e o método em casa.",
  },
  {
    icon: Eye,
    title: "Manhãs de observação",
    text: "A família pode assistir, sem interferir, a um ciclo de trabalho e ver o ambiente funcionando.",
  },
  {
    icon: MessagesSquare,
    title: "Canal direto",
    text: "Recados pela agenda digital e resposta da secretaria no mesmo dia útil.",
  },
];

export const Family = () => (
  <section id="familia" aria-labelledby="familia-titulo" className="py-16 sm:py-24">
    <Container className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <SectionTitle
          id="familia"
          title="A família faz parte da escola"
          lead="Quando casa e escola falam a mesma língua, a criança ganha. Por isso a família participa, e não só acompanha."
        />
      </div>
      <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
        {familyWays.map(({ icon: Icon, title, text }) => (
          <li key={title} className="border-t border-line py-7">
            <span className="flex size-11 items-center justify-center rounded-full bg-wash text-accent">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-[20px] font-semibold">{title}</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{text}</p>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);

export const Questions = () => (
  <section id="duvidas" aria-labelledby="duvidas-titulo" className="border-t border-line py-16 sm:py-24">
    <Container className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <SectionTitle id="duvidas" title="Dúvidas das famílias" lead="Não achou a sua? Pergunte na visita ou pelo WhatsApp." />
      </div>
      <div className="lg:col-span-8">
        {questions.map(({ question, answer }) => (
          <details key={question} className="group border-b border-line first:border-t">
            <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 rounded-lg py-4 text-[18px] font-semibold">
              {question}
              <ChevronDown
                className="size-5 shrink-0 text-ink-soft transition-transform group-open:rotate-180 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </summary>
            <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-ink-soft">{answer}</p>
          </details>
        ))}
      </div>
    </Container>
  </section>
);
