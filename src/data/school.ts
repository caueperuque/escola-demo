/**
 * Conteúdo da escola. Para uma escola real, basta trocar este arquivo:
 * nome, contatos, turmas, rotina e perguntas saem todos daqui.
 */

export type Group = {
  id: string;
  name: string;
  ages: string;
  /** Faixa em anos, usada na régua de idades. */
  from: number;
  to: number;
  summary: string;
  highlights: string[];
  periods: string;
};

export type Moment = { time: string; title: string; text: string; integralOnly?: boolean };

export type Question = { question: string; answer: string };

export const school = {
  name: "Escola Jatobá",
  kind: "Escola montessoriana",
  city: "Presidente Prudente",
  address: "Rua dos Ipês, 120, Jardim das Flores",
  cityLine: "Presidente Prudente, SP",
  /** Número em formato internacional, só dígitos. Na demonstração é o WhatsApp da BM Softwares. */
  whatsapp: "5518996640040",
  phoneLabel: "(18) 99664-0040",
  instagram: "escolajatoba",
  visitHours: "Visitas de segunda a sexta, das 8h às 11h e das 14h às 16h",
  officeHours: "Secretaria de segunda a sexta, das 7h às 18h",
  /** Ano letivo das matrículas abertas e data de corte que a escola usa para encaixar a criança no ambiente. */
  enrollmentYear: 2027,
  cutoff: { day: 31, month: 3 },
  /** Portal ou agenda que as famílias já usam. Na demonstração, uma página explica o que entra ali. */
  familyPortalUrl: "/area-da-familia",
  brand: {
    light: "#2e6b4f",
    dark: "#86c9a4",
    onLight: "#ffffff",
    onDark: "#0e1a14",
  },
};

export const groups: Group[] = [
  {
    id: "materna",
    name: "Materna",
    ages: "Primeiros meses a 1 ano e meio",
    from: 0,
    to: 1.5,
    summary:
      "Um ambiente calmo para o bebê se mover livre no chão, descobrir o próprio corpo e criar vínculo com poucas educadoras de referência.",
    highlights: [
      "Até 8 bebês com três educadoras",
      "Rotina de sono e alimentação combinada com a família",
      "Espaço no chão com espelho, barra de apoio e móbiles",
    ],
    periods: "Manhã, tarde ou integral",
  },
  {
    id: "nido",
    name: "Nido",
    ages: "1 ano e meio a 3 anos",
    from: 1.5,
    to: 3,
    summary:
      "Nido é ninho, em italiano. Os primeiros passos de autonomia: comer sozinho, se vestir, guardar o que usou e conversar com outras crianças.",
    highlights: [
      "Até 12 crianças com duas educadoras",
      "Adaptação gradual, com a família por perto",
      "Desfralde no tempo de cada criança",
    ],
    periods: "Manhã, tarde ou integral",
  },
  {
    id: "infantile",
    name: "Infantile",
    ages: "3 a 6 anos",
    from: 3,
    to: 6,
    summary:
      "Vida prática, materiais sensoriais, linguagem e matemática concreta. As letras e os números chegam pelas mãos antes de chegar ao papel.",
    highlights: [
      "Até 24 crianças com duas educadoras",
      "Idades misturadas: os maiores ajudam os menores",
      "Alfabetização com letras de lixa e alfabeto móvel",
    ],
    periods: "Manhã, tarde ou integral",
  },
  {
    id: "elementar",
    name: "Elementar",
    ages: "6 a 9 anos",
    from: 6,
    to: 9,
    summary:
      "A curiosidade vira pesquisa. As crianças estudam ciências, história e geografia a partir de grandes histórias e projetos, cumprindo a BNCC.",
    highlights: [
      "Até 24 crianças com duas educadoras",
      "Plano de trabalho semanal combinado com cada aluno",
      "Relatórios de acompanhamento em vez de notas",
    ],
    periods: "Manhã ou integral",
  },
];

export const routine: Moment[] = [
  { time: "7h30", title: "Chegada", text: "A criança guarda a mochila, troca o sapato e cumprimenta a turma." },
  {
    time: "8h",
    title: "Ciclo de trabalho",
    text: "Três horas sem interrupção. Cada um escolhe o material, trabalha sozinho ou em dupla e recebe apresentações individuais.",
  },
  { time: "9h30", title: "Lanche à vontade", text: "A mesa fica posta. Quem tem fome se serve, come e lava o próprio prato." },
  { time: "11h", title: "Área externa e horta", text: "Correr, subir, regar, colher. Movimento faz parte do aprendizado." },
  { time: "11h45", title: "Roda e saída do meio período", text: "A turma conta o que fez e se despede." },
  { time: "12h", title: "Almoço", text: "As crianças põem a mesa e almoçam juntas, com as educadoras.", integralOnly: true },
  { time: "13h", title: "Descanso", text: "Cada criança tem seu colchonete e um canto tranquilo.", integralOnly: true },
  { time: "14h30", title: "Ateliê, música e movimento", text: "Arte, canto, dança e brincadeira livre.", integralOnly: true },
  { time: "17h", title: "Saída do integral", text: "Família recebe um breve relato do dia quando há algo a contar.", integralOnly: true },
];

export const questions: Question[] = [
  {
    question: "O método Montessori serve para qualquer criança?",
    answer:
      "Sim. O ambiente é pensado para que cada criança avance no próprio ritmo, por isso funciona tanto para quem é mais agitado quanto para quem é mais quieto. Na visita, a gente conversa sobre a sua criança em particular.",
  },
  {
    question: "Se a criança escolhe o que fazer, ela não fica só no que gosta?",
    answer:
      "A escolha é livre dentro do que foi apresentado a ela. As educadoras observam todos os dias e convidam a criança para os materiais de que ela precisa, com cuidado para que nenhuma área fique para trás.",
  },
  {
    question: "Como vocês acompanham o aprendizado sem provas?",
    answer:
      "Cada educadora registra o que a criança trabalhou e o que já domina. A família recebe um relatório por semestre e tem duas reuniões individuais por ano, além de conversas sempre que precisar.",
  },
  {
    question: "Como funciona a adaptação?",
    answer:
      "Nas primeiras duas semanas o tempo na escola cresce aos poucos, com um responsável disponível por perto. O ritmo é combinado com a família e respeita o que a criança mostra.",
  },
  {
    question: "Vocês oferecem período integral e alimentação?",
    answer:
      "Sim. O integral inclui almoço e dois lanches preparados na escola, com cardápio feito por nutricionista. Restrições alimentares são combinadas na matrícula.",
  },
  {
    question: "Quando abrem as matrículas?",
    answer:
      "As matrículas ficam abertas o ano todo enquanto houver vaga. Como as turmas são pequenas, o primeiro passo é agendar uma visita.",
  },
];

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${school.whatsapp}?text=${encodeURIComponent(message)}`;
