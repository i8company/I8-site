import { useEffect, useRef, useState } from 'react';
import Counter from '@/components/Counter';
import RubberSegment from '@/components/RubberSegment';
import StatusMark from '@/components/StatusMark';
import { semMovimento, usarVisivel } from './usarVisivel.js';

const INICIAL = 30;
const CUSTO = 10;
const CASOS = {
  entregue: {
    status: 'done',
    titulo: 'O vídeo ficou pronto',
    fim: 'As 10 moedas pagaram a produção. Não há estorno.',
    saldo: INICIAL - CUSTO
  },
  falhou: {
    status: 'failed',
    titulo: 'O vídeo não foi entregue',
    fim: 'As 10 moedas voltaram sozinhas para o saldo.',
    saldo: INICIAL
  }
};

/** Mostra a regra de estorno funcionando: pede o vídeo, desconta e encerra. */
export default function Moedas({ base }) {
  const raiz = useRef(null);
  const visivel = usarVisivel(raiz);
  const [caso, setCaso] = useState('falhou');
  const [passo, setPasso] = useState(semMovimento() ? 2 : 0);

  useEffect(() => {
    if (!visivel || passo >= 2) return undefined;
    const t = setTimeout(() => setPasso(passo + 1), passo ? 1900 : 900);
    return () => clearTimeout(t);
  }, [visivel, passo, caso]);

  const c = CASOS[caso];
  const saldo = passo === 0 ? INICIAL : passo === 1 ? INICIAL - CUSTO : c.saldo;
  const trocar = (novo) => {
    setCaso(novo);
    setPasso(semMovimento() ? 2 : 0);
  };

  return (
    <div className="moedas" ref={raiz}>
      <RubberSegment
        aria-label="Escolha o que aconteceu com o vídeo"
        items={[
          { value: 'falhou', label: 'Não entregue' },
          { value: 'entregue', label: 'Entregue' }
        ]}
        value={caso}
        onChange={trocar}
        size="lg"
        trackColor="#140c26"
        thumbColor="#c9a6ff"
        textColor="#f4f0fa"
        activeTextColor="#1d1034"
      />
      <div className="moedas-saldo">
        <span className="moeda" aria-hidden="true"><img src={`${base}assets/i8.webp`} alt="" /></span>
        <span className="moedas-numero">
          <Counter value={saldo} locale="pt-BR" fontSize={76} fontWeight={700} fade={0} duration={0.9} />
          <small>moedas no saldo</small>
        </span>
      </div>
      <ol className="moedas-passos">
        <li data-feito={passo >= 1}>
          <StatusMark status={passo >= 1 ? 'done' : 'running'} size={26} color="#c9a6ff" doneColor="#3ddc97" />
          <span><strong>Você pede um vídeo</strong>O app reserva 10 moedas.</span>
        </li>
        <li data-feito={passo >= 2} aria-live="polite">
          <StatusMark status={passo >= 2 ? c.status : passo === 1 ? 'running' : 'pending'} size={26} color="#c9a6ff" doneColor="#3ddc97" errorColor="#ffb14d" />
          <span><strong>{passo >= 2 ? c.titulo : 'O app produz o vídeo'}</strong>{passo >= 2 ? c.fim : 'A produção começa na hora.'}</span>
        </li>
      </ol>
    </div>
  );
}
