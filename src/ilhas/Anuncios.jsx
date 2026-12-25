import { useEffect, useRef, useState } from 'react';
import AgentRelay from '@/components/AgentRelay';
import { semMovimento, usarVisivel } from './usarVisivel.js';

const icone = (nome) => <i className={`ph-fill ph-${nome}`} />;
const CANAIS = [
  { id: 'instagram', name: 'Instagram', task: 'Quem se interessa pelo tema', color: '#ff5fa2', icon: icone('instagram-logo') },
  { id: 'facebook', name: 'Facebook', task: 'Quem mora perto de você', color: '#5b9dff', icon: icone('facebook-logo') },
  { id: 'google', name: 'Google', task: 'Quem está procurando agora', color: '#ffc247', icon: icone('google-logo') },
  { id: 'youtube', name: 'YouTube', task: 'Quem assiste ao assunto', color: '#ff6b5e', icon: icone('youtube-logo') }
];

export default function Anuncios() {
  const raiz = useRef(null);
  const visivel = usarVisivel(raiz);
  const [canal, setCanal] = useState('instagram');
  useEffect(() => {
    if (!visivel || semMovimento()) return undefined;
    const t = setTimeout(() => setCanal(CANAIS[(CANAIS.findIndex((c) => c.id === canal) + 1) % CANAIS.length].id), 2200);
    return () => clearTimeout(t);
  }, [visivel, canal]);
  return (
    <div className="bot-rota" ref={raiz}>
      <AgentRelay agents={CANAIS} value={canal} onChange={setCanal} label="Sua campanha" width="100%" spacing={14} duration={900} />
    </div>
  );
}
