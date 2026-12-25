import { useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import SpotlightCard from '@/components/SpotlightCard';
import Counter from '@/components/Counter';
import { Botao } from './Botao.jsx';

/** Aproveita o HTML do plano e acrescenta a luz, o preço girando e o botão. */
export default function Cartao({ html, cor }) {
  const dentro = useRef(null);
  useLayoutEffect(() => {
    const raizes = [];
    const montar = (el, conteudo) => {
      const r = createRoot(el);
      r.render(conteudo);
      raizes.push(r);
    };
    dentro.current.querySelectorAll('[data-preco]').forEach((el) => {
      montar(el, <Counter value={Number(el.dataset.preco)} locale="pt-BR" fontSize={innerWidth < 992 ? 58 : 46} fontWeight={650} fade={0} duration={1.1} />);
    });
    dentro.current.querySelectorAll('[data-plano-botao]').forEach((a) => {
      const caixa = document.createElement('span');
      caixa.className = 'botao-caixa botao-largo';
      a.replaceWith(caixa);
      montar(caixa, <Botao href={a.href} target="_blank" rel="noopener" tipo={a.dataset.planoBotao} texto={a.textContent.trim()} />);
    });
    return () => queueMicrotask(() => raizes.forEach((r) => r.unmount()));
  }, []);
  return (
    <SpotlightCard className="plano-luz" spotlightColor={cor} intensity={0.28} spotlightSize={360} borderGlow={0.9} proximity={140}>
      <div ref={dentro} className="plano-dentro" dangerouslySetInnerHTML={{ __html: html }} />
    </SpotlightCard>
  );
}
