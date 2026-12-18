"use client";

import { useEffect, useState } from "react";

/**
 * true depois que o botão do topo sai da tela e até a seção de visita aparecer.
 * Calculado pela posição de rolagem (sem IntersectionObserver), uma vez por quadro.
 */
export const useCtaVisible = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const heroCta = document.getElementById("cta-topo");
      const visit = document.getElementById("visita");
      if (!heroCta || !visit) return;
      const passedHero = heroCta.getBoundingClientRect().bottom < 0;
      const reachedVisit = visit.getBoundingClientRect().top < window.innerHeight;
      setVisible(passedHero && !reachedVisit);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return visible;
};
