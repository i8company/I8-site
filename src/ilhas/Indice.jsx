import { useEffect, useMemo, useState } from 'react';
import LineSidebar from '@/components/LineSidebar';

/** Índice da política: acompanha a leitura e continua feito de links comuns. */
export default function Indice({ html }) {
  const links = useMemo(() => {
    const caixa = document.createElement('div');
    caixa.innerHTML = html;
    return [...caixa.querySelectorAll('a')].map((a) => ({ alvo: a.getAttribute('href'), nome: a.textContent }));
  }, [html]);
  const [atual, setAtual] = useState(0);

  useEffect(() => {
    const secoes = links.map((l) => document.querySelector(l.alvo));
    let quadro = 0;
    const medir = () => {
      quadro = 0;
      const fim = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const passou = secoes.findLastIndex((s) => s.getBoundingClientRect().top < innerHeight * 0.35);
      setAtual(fim ? secoes.length - 1 : Math.max(0, passou));
    };
    const pedir = () => (quadro ||= requestAnimationFrame(medir));
    medir();
    addEventListener('scroll', pedir, { passive: true });
    return () => {
      removeEventListener('scroll', pedir);
      cancelAnimationFrame(quadro);
    };
  }, [links]);

  const itens = useMemo(() => links.map((l) => <a key={l.alvo} href={l.alvo}>{l.nome}</a>), [links]);
  return (
    <LineSidebar
      items={itens}
      active={atual}
      showIndex={false}
      accentColor="#6a2be6"
      textColor="#57496f"
      markerColor="#b7a5da"
      markerLength={34}
      markerGap={14}
      maxShift={10}
      itemGap={15}
      fontSize={1}
      proximityRadius={70}
    />
  );
}
