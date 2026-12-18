"use client";

import { AtSign, Check, Clock, MapPin, MessageCircle } from "lucide-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { useForm, useWatch, type UseFormRegisterReturn } from "react-hook-form";
import { buildWhatsAppUrl, groups, school } from "@/data/school";
import { getServerVisitIntent, getVisitIntent, subscribeVisitIntent } from "@/lib/visit-intent";

type VisitForm = {
  name: string;
  age: string;
  period: string;
  notes: string;
};

const periods = ["Manhã", "Tarde"];

const buildMessage = ({ name, age, period, notes }: VisitForm, birth?: string) => {
  const group = groups.find(({ id }) => id === age);
  const lines = [
    `*Visita · ${school.name}*`,
    "Olá! Gostaria de agendar uma visita à escola.",
    "",
    `Nome: ${name.trim()}`,
    group ? `Idade da criança: ${group.ages.charAt(0).toLowerCase()}${group.ages.slice(1)} (${group.name})` : "",
    birth && group ? `Data de nascimento: ${birth} (em ${school.enrollmentYear}, ${group.name})` : "",
    `Melhor período para visitar: ${period.toLowerCase()}`,
  ];
  if (notes.trim()) lines.push(`Observações: ${notes.trim()}`);
  return lines.filter((line, index) => line !== "" || index === 2).join("\n");
};

const fieldError = "mt-2 text-[15px] font-medium text-rod-red";

const Chip = ({
  label,
  hint,
  value,
  registration,
  invalid,
  describedBy,
}: {
  label: string;
  hint?: string;
  value: string;
  registration: UseFormRegisterReturn;
  invalid: boolean;
  describedBy?: string;
}) => (
  <label className="relative block cursor-pointer">
    <input
      type="radio"
      value={value}
      {...registration}
      aria-describedby={describedBy}
      className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-2xl"
    />
    <span className={`flex min-h-12 flex-col justify-center rounded-2xl border ${invalid ? "border-rod-red" : "border-field"} px-4 py-2.5 transition-colors peer-[:hover:not(:checked)]:bg-wash peer-checked:border-accent peer-checked:bg-accent peer-checked:text-accent-ink peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-accent`}>
      <span className="text-[16px] font-semibold">{label}</span>
      {hint && <span className="text-[14px] opacity-80">{hint}</span>}
    </span>
  </label>
);

export const Visit = () => {
  const ids = useId();
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  // Para onde levar o foco depois de uma ação da pessoa; nunca ao abrir a página.
  const [focusTarget, setFocusTarget] = useState<"done" | "form" | null>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const {
    register,
    handleSubmit,
    setFocus,
    setValue,
    control,
    formState: { errors },
  } = useForm<VisitForm>({
    mode: "onTouched",
    defaultValues: { name: "", age: "", period: "", notes: "" },
  });

  // Vindo do "Descubra o ambiente": marca a idade e guarda a data de nascimento para a mensagem.
  const intent = useSyncExternalStore(subscribeVisitIntent, getVisitIntent, getServerVisitIntent);
  useEffect(() => {
    if (intent) setValue("age", intent.groupId, { shouldValidate: true });
  }, [intent, setValue]);
  const age = useWatch({ control, name: "age" });
  const birth = intent && intent.groupId === age ? intent.birth : undefined;
  const birthGroup = groups.find(({ id }) => id === age);

  const onSubmit = (data: VisitForm) => {
    const url = buildWhatsAppUrl(buildMessage(data, birth));
    setSentUrl(url);
    setFocusTarget("done");
    window.open(url, "_blank", "noopener");
  };

  // O cartão de confirmação é mais baixo que o formulário: traz para a tela e põe o foco nele.
  // Ao voltar para o formulário, o foco vai para o primeiro campo.
  useEffect(() => {
    if (focusTarget === "done") {
      doneRef.current?.scrollIntoView({ block: "center" });
      doneRef.current?.focus({ preventScroll: true });
    } else if (focusTarget === "form") {
      setFocus("name");
    }
  }, [focusTarget, setFocus]);

  const err = (name: keyof VisitForm) => `${ids}-${name}-erro`;

  return (
    <section id="visita" aria-labelledby="visita-titulo" className="bg-accent py-16 text-accent-ink sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="visita-titulo" className="display text-[36px] sm:text-[48px]">
            Venha conhecer a escola
          </h2>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed opacity-90 sm:text-[19px]">
            A visita dura cerca de 40 minutos, com a coordenação. Traga a criança se quiser: ela pode explorar os
            ambientes enquanto vocês conversam.
          </p>

          <dl className="mt-10 space-y-6 text-[16px]">
            <div className="flex gap-3">
              <dt>
                <MapPin className="mt-0.5 size-5" aria-label="Endereço" />
              </dt>
              <dd>
                {school.address}
                <br />
                {school.cityLine}
              </dd>
            </div>
            <div className="flex gap-3">
              <dt>
                <Clock className="mt-0.5 size-5" aria-label="Horários" />
              </dt>
              <dd>{school.visitHours}</dd>
            </div>
            <div className="flex gap-3">
              <dt>
                <MessageCircle className="mt-3 size-5" aria-label="WhatsApp" />
              </dt>
              <dd>
                <a href={buildWhatsAppUrl("Olá! Gostaria de saber mais sobre a escola.")} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                  {school.phoneLabel}
                </a>
              </dd>
            </div>
            <div className="flex gap-3">
              <dt>
                <AtSign className="mt-3 size-5" aria-label="Instagram" />
              </dt>
              {/* Perfil fictício: sem link, para não levar a uma conta real de outra pessoa. */}
              <dd className="pt-2.5">
                <span className="font-semibold">@{school.instagram}</span>{" "}
                <span className="opacity-80">(perfil de exemplo)</span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl bg-surface p-5 text-ink shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)] sm:p-9 lg:col-span-7">
          {sentUrl ? (
            <div role="status" className="flex min-h-[420px] flex-col items-start justify-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-wash text-accent">
                <Check className="size-7" aria-hidden="true" />
              </span>
              <h3 ref={doneRef} tabIndex={-1} className="display mt-6 rounded-lg text-[30px]">
                Sua mensagem está pronta
              </h3>
              <p className="mt-3 max-w-md text-[17px] leading-relaxed text-ink-soft">
                Se o WhatsApp abriu, é só enviar. Se não abriu, toque no botão abaixo. A secretaria responde em
                horário comercial para confirmar o dia e o horário da visita.
              </p>
              <a
                href={sentUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 flex h-12 items-center rounded-full bg-accent px-6 text-[16px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
              >
                Abrir o WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setSentUrl(null);
                  setFocusTarget("form");
                }}
                className="mt-3 flex h-11 cursor-pointer items-center rounded-full px-2 text-[16px] font-semibold text-ink-soft underline underline-offset-4 hover:text-ink"
              >
                Alterar os dados
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
              <div>
                <h3 className="text-[22px] font-semibold">Agendar visita</h3>
                <p className="mt-1 text-[15px] text-ink-soft">A mensagem sai pronta no WhatsApp da escola.</p>
              </div>

              <div>
                <label htmlFor={`${ids}-name`} className="block text-[16px] font-semibold">
                  Seu nome
                </label>
                <input
                  id={`${ids}-name`}
                  type="text"
                  autoComplete="name"
                  autoCapitalize="words"
                  enterKeyHint="next"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? err("name") : undefined}
                  {...register("name", {
                    validate: (value) => value.trim().length >= 2 || "Escreva seu nome, para a escola saber quem vai visitar.",
                  })}
                  className="mt-2 h-12 w-full rounded-xl border border-field bg-page px-4 text-[17px] transition-colors placeholder:text-ink-soft/70 focus-visible:border-accent aria-invalid:border-rod-red"
                  placeholder="Ex.: Mariana Souza"
                />
                {errors.name && (
                  <p id={err("name")} className={fieldError}>
                    {errors.name.message}
                  </p>
                )}
              </div>

              <fieldset>
                <legend className="text-[16px] font-semibold">Idade da criança</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {groups.map((group) => (
                    <Chip
                      key={group.id}
                      value={group.id}
                      label={group.ages.replace(/ \(.*\)$/, "")}
                      hint={group.name}
                      invalid={!!errors.age}
                      describedBy={errors.age ? err("age") : undefined}
                      registration={register("age", { required: "Escolha a idade da criança." })}
                    />
                  ))}
                </div>
                {birth && birthGroup && (
                  <p className="mt-2 text-[15px] text-ink-soft">
                    Pela data de nascimento ({birth}), em {school.enrollmentYear} a criança vai para o ambiente{" "}
                    {birthGroup.name}.
                  </p>
                )}
                {errors.age && (
                  <p id={err("age")} className={fieldError}>
                    {errors.age.message}
                  </p>
                )}
              </fieldset>

              <fieldset>
                <legend className="text-[16px] font-semibold">Melhor período para a visita</legend>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:max-w-sm">
                  {periods.map((period) => (
                    <Chip
                      key={period}
                      value={period}
                      label={period}
                      invalid={!!errors.period}
                      describedBy={errors.period ? err("period") : undefined}
                      registration={register("period", { required: "Escolha manhã ou tarde." })}
                    />
                  ))}
                </div>
                {errors.period && (
                  <p id={err("period")} className={fieldError}>
                    {errors.period.message}
                  </p>
                )}
              </fieldset>

              <div>
                <label htmlFor={`${ids}-notes`} className="block text-[16px] font-semibold">
                  Quer contar algo antes? <span className="font-normal text-ink-soft">(opcional)</span>
                </label>
                <textarea
                  id={`${ids}-notes`}
                  rows={3}
                  {...register("notes")}
                  className="mt-2 w-full resize-y rounded-xl border border-field bg-page px-4 py-3 text-[17px] leading-relaxed transition-colors placeholder:text-ink-soft/70 focus-visible:border-accent"
                  placeholder="Ex.: dia da semana que fica melhor, ou se a criança vem junto"
                />
              </div>

              <button
                type="submit"
                className="flex h-13 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 sm:px-7 text-[17px] font-semibold text-accent-ink transition-opacity hover:opacity-90 sm:w-auto"
              >
                <MessageCircle className="hidden size-5 min-[360px]:block" aria-hidden="true" />
                Agendar pelo WhatsApp
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
