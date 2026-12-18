"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { school } from "@/data/school";
import { cutoffLabel, maskBirthDate, parseBirthDate, placementFor, type Placement } from "@/lib/placement";
import { setVisitIntent } from "@/lib/visit-intent";

type FinderForm = { birth: string };

const validateBirth = (value: string) => {
  if (value.replace(/\D/g, "").length < 8) return "Digite a data completa, como 12/05/2023.";
  const date = parseBirthDate(value);
  if (!date) return "Essa data não existe. Confira o dia e o mês.";
  if (placementFor(date).kind === "future") return "A data está no futuro. Confira o ano.";
  return true;
};

/** "Descubra o ambiente": pela data de nascimento, mostra o ambiente da criança no ano das matrículas. */
export const Finder = () => {
  const ids = useId();
  const [result, setResult] = useState<{ placement: Placement; birth: string } | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FinderForm>({ mode: "onTouched", defaultValues: { birth: "" } });

  const birthField = register("birth", { validate: validateBirth });
  const year = school.enrollmentYear;

  const onSubmit = ({ birth }: FinderForm) => {
    const date = parseBirthDate(birth);
    if (date) setResult({ placement: placementFor(date), birth });
  };

  return (
    <div className="mt-14 grid gap-8 rounded-3xl bg-wash p-6 sm:p-9 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <h3 id={`${ids}-titulo`} className="display text-[28px] sm:text-[34px]">
          Em qual ambiente sua criança fica em {year}?
        </h3>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft sm:text-[17px]">
          Digite a data de nascimento. A escola considera a idade completa até {cutoffLabel()} para encaixar a criança
          no ambiente.
        </p>
      </div>

      <div className="lg:col-span-7">
        <form onSubmit={handleSubmit(onSubmit)} noValidate aria-labelledby={`${ids}-titulo`}>
          <label htmlFor={`${ids}-birth`} className="block text-[16px] font-semibold">
            Data de nascimento da criança
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id={`${ids}-birth`}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              enterKeyHint="go"
              maxLength={10}
              placeholder="dd/mm/aaaa"
              aria-invalid={!!errors.birth}
              aria-describedby={errors.birth ? `${ids}-erro` : undefined}
              {...birthField}
              onChange={(event) => {
                event.target.value = maskBirthDate(event.target.value);
                birthField.onChange(event);
              }}
              className="h-13 w-full rounded-xl border border-field bg-page px-4 text-[17px] tabular-nums transition-colors placeholder:text-ink-soft/70 focus-visible:border-accent aria-invalid:border-rod-red sm:max-w-56"
            />
            <button
              type="submit"
              className="flex h-13 shrink-0 cursor-pointer items-center justify-center rounded-full bg-accent px-6 text-[17px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
            >
              Ver o ambiente
            </button>
          </div>
          {errors.birth && (
            <p id={`${ids}-erro`} className="mt-2 text-[15px] font-medium text-rod-red">
              {errors.birth.message}
            </p>
          )}
        </form>

        <div aria-live="polite" className="empty:hidden">
          {result?.placement.kind === "group" && (
            <div className="mt-6 rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <p className="text-[15px] text-ink-soft">Em {year}, o ambiente da sua criança é</p>
              <p className="display mt-1 text-[34px]">{result.placement.group.name}</p>
              <p className="mt-1 text-[16px] font-medium text-accent">{result.placement.group.ages}</p>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{result.placement.group.summary}</p>
              <a
                href="#visita"
                onClick={() => {
                  if (result.placement.kind === "group") {
                    setVisitIntent({ groupId: result.placement.group.id, birth: result.birth });
                  }
                }}
                className="mt-5 inline-flex h-12 items-center rounded-full bg-accent px-6 text-[16px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
              >
                Agendar uma visita
              </a>
            </div>
          )}
          {result?.placement.kind === "older" && (
            <div className="mt-6 rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <p className="text-[17px] font-semibold">Em {year}, a criança terá 9 anos ou mais.</p>
              <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">
                O Elementar vai até os 9 anos. Fale com a secretaria para saber como continuar o caminho montessoriano.
              </p>
              <a
                href="#visita"
                className="mt-5 inline-flex h-12 items-center rounded-full border border-field px-6 text-[16px] font-semibold transition-colors hover:bg-wash"
              >
                Falar com a escola
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
