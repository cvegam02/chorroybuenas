/**
 * Movimiento de inicio (FEAT-68, decisión 5). Todo corre ya en el navegador: la página pre-generada y quien pidió
 * menos movimiento la ven quieta.
 */
export const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Llama a `update` una vez por cuadro mientras el visitante desplaza la página, y una vez al empezar. */
export const subscribeToScrollFrames = (update: () => void): (() => void) => {
  let frame = 0;
  const onScroll = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    window.cancelAnimationFrame(frame);
  };
};

/**
 * Las piezas marcadas con `.reveal` dentro de `root` entran al aparecer. Solo se esconden las que todavía no se
 * ven, para que nada quede invisible si el visitante ya bajó o llegó con un ancla.
 */
export const revealOnScroll = (root: HTMLElement): (() => void) => {
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) return () => {};

  const pending = Array.from(root.querySelectorAll<HTMLElement>('.reveal')).filter(
    (element) => element.getBoundingClientRect().top > window.innerHeight
  );
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('reveal--pending');
        observer.unobserve(entry.target);
      }),
    { threshold: 0.12 }
  );

  pending.forEach((element) => {
    element.classList.add('reveal--pending');
    observer.observe(element);
  });

  return () => {
    observer.disconnect();
    pending.forEach((element) => element.classList.remove('reveal--pending'));
  };
};
