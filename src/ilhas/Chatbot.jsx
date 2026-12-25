import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import AgentRelay from '@/components/AgentRelay';
import { semMovimento, usarVisivel } from './usarVisivel.js';

const icone = (nome) => <i className={`ph-fill ph-${nome}`} />;

const AGENTES = [
  { id: 'responde', name: 'Tira a dúvida', task: 'Preço, prazo, endereço', color: '#3ddc97', icon: icone('chat-circle-dots') },
  { id: 'agenda', name: 'Marca o horário', task: 'Direto na agenda', color: '#a77bff', icon: icone('calendar-check') },
  { id: 'vende', name: 'Fecha o pedido', task: 'Manda o resumo e o link', color: '#ffb347', icon: icone('shopping-bag') },
  { id: 'equipe', name: 'Chama a equipe', task: 'Com o histórico junto', color: '#5ab8ff', icon: icone('headset') }
];

// [quem fala, texto, hora]
const CONVERSAS = {
  responde: [
    ['cliente', 'Oi! Vocês abrem sábado? Quanto custa a limpeza?', '22:14'],
    ['ia', 'Oi, Marina! Abrimos sábado das 8h às 13h. A limpeza sai por R$ 180.', '22:14'],
    ['ia', 'Quer que eu veja um horário para você?', '22:14']
  ],
  agenda: [
    ['cliente', 'Quero sim, sábado cedo', '22:15'],
    ['ia', 'Tenho 8h30 e 10h. Qual fica melhor?', '22:15'],
    ['cliente', '8h30', '22:16'],
    ['cartao', 'Horário marcado', 'Sábado, 8h30', '22:16']
  ],
  vende: [
    ['cliente', 'Tem o kit clareador?', '22:18'],
    ['ia', 'Tem, por R$ 240. Entrega amanhã na sua região.', '22:18'],
    ['cliente', 'Pode mandar', '22:19'],
    ['cartao', 'Pedido confirmado', 'Kit clareador, R$ 240', '22:19']
  ],
  equipe: [
    ['cliente', 'Consigo parcelar em mais vezes?', '22:21'],
    ['ia', 'Essa condição quem aprova é a equipe. Já passei sua conversa para a Bia.', '22:21'],
    ['cartao', 'Conversa com a Bia', 'Ela responde às 8h', '22:21']
  ]
};

const Balao = ({ fala }) => {
  const [quem, texto, extra, hora] = fala;
  const entrada = { layout: 'position', initial: { opacity: 0, y: 18, scale: 0.9 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { type: 'spring', stiffness: 420, damping: 30 } };
  if (quem === 'cartao')
    return (
      <motion.div className="zap-cartao" {...entrada}>
        <i className="ph-fill ph-check-circle" />
        <span>
          <strong>{texto}</strong>
          {extra}
        </span>
        <time>{hora}</time>
      </motion.div>
    );
  return (
    <motion.p className={`zap-balao zap-${quem}`} style={{ transformOrigin: quem === 'ia' ? '100% 100%' : '0% 100%' }} {...entrada}>
      {texto}
      <time>
        {extra}
        {quem === 'ia' && <i className="ph-bold ph-checks" />}
      </time>
    </motion.p>
  );
};

export default function Chatbot({ base }) {
  const raiz = useRef(null);
  const visivel = usarVisivel(raiz);
  const [agente, setAgente] = useState('responde');
  const [ate, setAte] = useState(0);
  const [digitando, setDigitando] = useState(false);
  const falas = CONVERSAS[agente];
  const parado = semMovimento();

  useEffect(() => {
    if (parado) {
      setAte(falas.length);
      return undefined;
    }
    if (!visivel) return undefined;
    let t;
    if (ate >= falas.length) {
      t = setTimeout(() => {
        const i = AGENTES.findIndex((a) => a.id === agente);
        setAte(1);
        setAgente(AGENTES[(i + 1) % AGENTES.length].id);
      }, 3400);
    } else {
      const daIa = falas[ate][0] !== 'cliente';
      setDigitando(daIa);
      t = setTimeout(() => {
        setDigitando(false);
        setAte((n) => n + 1);
      }, daIa ? 1250 : 850);
    }
    return () => clearTimeout(t);
  }, [visivel, agente, ate, falas, parado]);

  const escolher = (id) => {
    setAte(1);
    setDigitando(false);
    setAgente(id);
  };

  return (
    <div className="bot-cena" ref={raiz}>
      <div className="bot-rota">
        <AgentRelay agents={AGENTES} value={agente} onChange={escolher} label="Agente i8" width="100%" spacing={14} duration={900} />
      </div>
      <div className="zap" role="img" aria-label="Exemplo de conversa do agente de IA com uma cliente no WhatsApp">
        <div className="zap-topo">
          <img src={`${base}assets/i8.webp`} alt="" />
          <span>
            <strong>Sua empresa</strong>
            <small>{digitando ? 'digitando...' : 'online'}</small>
          </span>
          <i className="ph-fill ph-phone" />
          <i className="ph-bold ph-dots-three-vertical" />
        </div>
        <div className="zap-tela">
          <AnimatePresence mode="popLayout">
            {falas.slice(0, ate).map((f, i) => (
              <Balao key={agente + i} fala={f} />
            ))}
            {digitando && (
              <motion.span key="digitando" className="zap-digitando" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
                <b />
                <b />
                <b />
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <div className="zap-campo">
          <span>Mensagem</span>
          <i className="ph-fill ph-microphone" />
        </div>
      </div>
    </div>
  );
}
