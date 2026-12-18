"use client";

import { useState } from "react";
import { routine } from "@/data/school";

const options = [
  { id: "meio", label: "Meio período" },
  { id: "integral", label: "Integral" },
] as const;

type Option = (typeof options)[number]["id"];

export const Routine = () => {
  const [period, setPeriod] = useState<Option>("integral");
  const moments = period === "integral" ? routine : routine.filter((moment) => !moment.integralOnly);

  return (
    <section id="rotina" aria-labelledby="rotina-titulo" className="border-t border-line py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="rotina-titulo" className="display text-[34px] sm:text-[44px]">
            Um dia na Casa das Crianças
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-soft sm:text-[19px]">
            O coração do dia é o ciclo de trabalho: três horas seguidas para a criança se concentrar sem ser
            interrompida. As outras turmas seguem o mesmo ritmo, ajustado à idade.
          </p>

          <div role="group" aria-label="Período" className="mt-8 inline-flex rounded-full border border-field p-1">
            {options.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={period === id}
                onClick={() => setPeriod(id)}
                className="h-11 cursor-pointer rounded-full px-5 text-[15px] font-semibold text-ink-soft transition-colors hover:text-ink aria-pressed:bg-accent aria-pressed:text-accent-ink"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <ol className="lg:col-span-7">
          {moments.map(({ time, title, text }, index) => (
            <li key={time} className="grid grid-cols-[4.5rem_1fr] gap-x-4 sm:grid-cols-[5.5rem_1fr]">
              <p className="display pt-0.5 text-[20px] font-[600] tabular-nums sm:text-[22px]">{time}</p>
              <div className={`relative border-l-2 border-line pb-8 pl-6 ${index === moments.length - 1 ? "border-transparent pb-0" : ""}`}>
                <span
                  className="absolute -left-[7px] top-2 size-3 rounded-full border-2 border-page bg-rod-red"
                  aria-hidden="true"
                />
                <h3 className="text-[18px] font-semibold">{title}</h3>
                <p className="mt-1 text-[16px] leading-relaxed text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
