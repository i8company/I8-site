import { useEffect, useState } from 'react';

export const semMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Verdadeiro só enquanto o elemento está na tela, para nada rodar escondido. */
export function usarVisivel(ref, margem = '0px') {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { rootMargin: margem, threshold: 0.15 });
    o.observe(ref.current);
    return () => o.disconnect();
  }, [ref, margem]);
  return visivel;
}
