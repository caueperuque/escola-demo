/**
 * Liga o "Descubra o ambiente" ao formulário de visita: quem descobriu o ambiente
 * chega ao formulário com a idade já marcada e a data de nascimento na mensagem.
 */
export type VisitIntent = { groupId: string; birth: string } | null;

let intent: VisitIntent = null;
const listeners = new Set<() => void>();

export const setVisitIntent = (next: VisitIntent) => {
  intent = next;
  listeners.forEach((listener) => listener());
};

export const subscribeVisitIntent = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const getVisitIntent = () => intent;
export const getServerVisitIntent = (): VisitIntent => null;
