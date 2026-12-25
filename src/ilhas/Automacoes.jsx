import { useEffect, useRef, useState } from 'react';
import {
  Invoice03Icon,
  MessageNotification01Icon,
  RepeatIcon,
  ContractsIcon,
  UserSwitchIcon
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import CallChip from '@/components/CallChip';
import LatticeLoader from '@/components/LatticeLoader';
import { semMovimento, usarVisivel } from './usarVisivel.js';

const TAREFAS = [
  { icon: MessageNotification01Icon, name: 'Follow-up', argument: 'Rita não respondeu a proposta', ms: 1500 },
  { icon: UserSwitchIcon, name: 'Distribuir lead', argument: 'João vai para o Caio', ms: 1100 },
  { icon: Invoice03Icon, name: 'Nota fiscal', argument: 'Pedido 218, R$ 1.480', ms: 1900 },
  { icon: ContractsIcon, name: 'Contrato', argument: 'Enviado para o Enzo assinar', ms: 1600 },
  { icon: RepeatIcon, name: 'Remarketing', argument: '34 clientes sem compra há 60 dias', ms: 1700 }
];

export default function Automacoes() {
  const raiz = useRef(null);
  const visivel = usarVisivel(raiz);
  const parado = semMovimento();
  const [passo, setPasso] = useState(parado ? TAREFAS.length : 0);

  useEffect(() => {
    if (!visivel || parado) return undefined;
    const fim = passo >= TAREFAS.length;
    const t = setTimeout(() => setPasso(fim ? 0 : passo + 1), fim ? 3200 : TAREFAS[passo].ms);
    return () => clearTimeout(t);
  }, [visivel, passo, parado]);

  const pronto = passo >= TAREFAS.length;
  return (
    <div className="auto-cena" ref={raiz} role="img" aria-label="Exemplo de cinco automações executando em sequência">
      <div className="auto-topo">
        <LatticeLoader label="Trabalhando por você" doneLabel="Tudo feito em" status={pronto ? 'done' : 'working'} pattern="orbit" color="#c9a6ff" doneColor="#3ddc97" cellSize={8} gap={3} fontSize={19} glow />
      </div>
      {TAREFAS.map((t, i) => (
        <div key={t.name} className="auto-linha" data-estado={i < passo ? 'feito' : i === passo ? 'agora' : 'fila'}>
          <CallChip icon={<HugeiconsIcon icon={t.icon} size={26} strokeWidth={1.8} />} name={t.name} argument={t.argument} status={i < passo ? 'done' : i === passo ? 'running' : 'idle'} expectedMs={t.ms} size={62} radius={16} color="#f4f0fa" surfaceColor="#21153a" progressColor="#a77bff" progressOpacity={0.28} doneColor="#3ddc97" />
        </div>
      ))}
    </div>
  );
}
