import { useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion, useScroll, useTransform } from 'motion/react';
import Counter from '@/components/Counter';
import { semMovimento, usarVisivel } from './usarVisivel.js';

const COLUNAS = [
  ['novo', 'Novo contato', '#8d6bff'],
  ['conversa', 'Em conversa', '#2f9bff'],
  ['proposta', 'Proposta enviada', '#ff9f2e'],
  ['fechado', 'Fechado', '#17b26a']
];

const CLIENTES = [
  { id: 'marina', nome: 'Marina Alves', quer: 'Limpeza e clareamento', valor: 420, canal: 'whatsapp', onde: 'novo', quando: '2 min' },
  { id: 'joao', nome: 'João Prado', quer: 'Revisão do carro', valor: 890, canal: 'instagram', onde: 'novo', quando: '9 min' },
  { id: 'lia', nome: 'Lia Moraes', quer: '12 vestidos para revenda', valor: 2160, canal: 'whatsapp', onde: 'conversa', quando: '14 min' },
  { id: 'caio', nome: 'Caio Nunes', quer: 'Encomenda de pães', valor: 380, canal: 'facebook', onde: 'conversa', quando: '31 min' },
  { id: 'rita', nome: 'Rita Campos', quer: 'Passeio de barco', valor: 1750, canal: 'instagram', onde: 'proposta', quando: '1 h' },
  { id: 'enzo', nome: 'Enzo Faria', quer: 'Jantar para 20 pessoas', valor: 3200, canal: 'whatsapp', onde: 'proposta', quando: '2 h' },
  { id: 'davi', nome: 'Davi Rocha', quer: 'Camisas da equipe', valor: 1480, canal: 'whatsapp', onde: 'fechado', quando: 'Hoje' }
];
const ORDEM = COLUNAS.map(([id]) => id);
const MENU = ['chats-circle', 'kanban', 'clipboard-text', 'package', 'currency-circle-dollar', 'chart-line-up'];

export default function Kanban({ base }) {
  const raiz = useRef(null);
  const visivel = usarVisivel(raiz);
  const [lista, setLista] = useState(CLIENTES);
  const [movido, setMovido] = useState(null);
  const vez = useRef(0);
  const parado = semMovimento();
  const { scrollYProgress } = useScroll({ target: raiz, offset: ['start end', 'start 0.25'] });
  const giro = useTransform(scrollYProgress, [0, 1], [parado ? 0 : 24, 0]);
  const escala = useTransform(scrollYProgress, [0, 1], [parado ? 1 : 0.9, 1]);

  const avancar = (id) => {
    setMovido(id);
    setLista((atual) => {
      const c = atual.find((x) => x.id === id);
      const onde = ORDEM[(ORDEM.indexOf(c.onde) + 1) % ORDEM.length];
      return [{ ...c, onde, quando: 'agora' }, ...atual.filter((x) => x.id !== id)];
    });
  };

  useEffect(() => {
    if (!visivel || parado) return undefined;
    const fila = ['enzo', 'marina', 'lia', 'rita', 'joao', 'caio', 'davi'];
    const t = setInterval(() => {
      avancar(fila[vez.current % fila.length]);
      vez.current += 1;
    }, 2300);
    return () => clearInterval(t);
  }, [visivel, parado]);

  return (
    <div className="crm-cena" ref={raiz}>
      <motion.div className="crm-janela" style={{ rotateX: giro, scale: escala }}>
        <aside className="crm-lateral" aria-hidden="true">
          <img src={`${base}assets/i8.webp`} alt="" />
          {MENU.map((m) => (
            <i key={m} className={`ph-fill ph-${m}${m === 'kanban' ? ' ativo' : ''}`} />
          ))}
        </aside>
        <div className="crm-corpo">
          <header className="crm-topo">
            <strong>Funil de vendas</strong>
            <span className="crm-busca" aria-hidden="true">
              <i className="ph-bold ph-magnifying-glass" /> Buscar cliente
            </span>
            <span className="crm-equipe" aria-hidden="true">
              {['lia', 'caio', 'rita'].map((p) => (
                <img key={p} src={`${base}assets/clientes/${p}.webp`} alt="" />
              ))}
            </span>
          </header>
          <LayoutGroup>
            <div className="crm-colunas">
              {COLUNAS.map(([id, nome, cor]) => {
                const cartoes = lista.filter((c) => c.onde === id);
                return (
                  <section key={id} className="crm-coluna" style={{ '--cor': cor }}>
                    <h3>
                      <b />
                      {nome}
                      <span>{cartoes.length}</span>
                    </h3>
                    <div className="crm-total">
                      <Counter value={cartoes.reduce((s, c) => s + c.valor, 0)} prefix="R$ " locale="pt-BR" fontSize={19} fontWeight={650} intro={false} fade={0} />
                    </div>
                    {cartoes.map((c) => (
                      <motion.button
                        layout
                        layoutId={c.id}
                        key={c.id}
                        type="button"
                        className={`crm-cartao${movido === c.id ? ' movido' : ''}`}
                        onClick={() => avancar(c.id)}
                        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                        aria-label={`${c.nome}, ${c.quer}. Mover para a próxima etapa`}
                      >
                        <span className="crm-pessoa">
                          <img src={`${base}assets/clientes/${c.id}.webp`} alt="" />
                          <span>
                            <strong>{c.nome}</strong>
                            <small>{c.quando}</small>
                          </span>
                          <i className={`ph-fill ph-${c.canal}-logo canal-${c.canal}`} />
                        </span>
                        <span className="crm-quer">{c.quer}</span>
                        <span className="crm-valor">R$ {c.valor.toLocaleString('pt-BR')}</span>
                      </motion.button>
                    ))}
                  </section>
                );
              })}
            </div>
          </LayoutGroup>
        </div>
      </motion.div>
    </div>
  );
}
