import { groups, school, type Group } from "@/data/school";

/** Converte "dd/mm/aaaa" em data, ou null se a data não existir. */
export const parseBirthDate = (value: string): Date | null => {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!match) return null;
  const [, d, m, y] = match.map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d ? date : null;
};

/** Mantém só os números e põe as barras: 12052023 vira 12/05/2023. */
export const maskBirthDate = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean).join("/");
};

const monthsBetween = (from: Date, to: Date) => {
  let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (to.getDate() < from.getDate()) months -= 1;
  return months;
};

export type Placement =
  | { kind: "group"; group: Group; months: number }
  | { kind: "older"; months: number }
  | { kind: "future" };

/** Ambiente da criança no ano das matrículas, pela idade na data de corte da escola. */
export const placementFor = (birth: Date, today = new Date()): Placement => {
  if (birth > today) return { kind: "future" };
  const cutoff = new Date(school.enrollmentYear, school.cutoff.month - 1, school.cutoff.day);
  const months = monthsBetween(birth, cutoff);
  const group = groups.find(({ from, to }) => months >= from * 12 && months < to * 12);
  return group ? { kind: "group", group, months } : { kind: "older", months };
};

export const cutoffLabel = () =>
  `${String(school.cutoff.day).padStart(2, "0")}/${String(school.cutoff.month).padStart(2, "0")}/${school.enrollmentYear}`;
