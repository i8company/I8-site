import { createRoot } from 'react-dom/client';
import { Botao } from './ilhas/Botao.jsx';

// Cada seção só baixa e monta seu componente quando está perto da tela.
const ILHAS = {
  menu: () => import('./ilhas/Menu.jsx'),
  canais: () => import('./ilhas/Canais.jsx'),
  chatbot: () => import('./ilhas/Chatbot.jsx'),
  robo: () => import('./ilhas/Robo.jsx'),
  kanban: () => import('./ilhas/Kanban.jsx'),
  automacoes: () => import('./ilhas/Automacoes.jsx'),
  anuncios: () => import('./ilhas/Anuncios.jsx'),
  videos: () => import('./ilhas/Videos.jsx'),
  cartao: () => import('./ilhas/Cartao.jsx'),
  vitrine: () => import('./ilhas/Vitrine.jsx'),
  titulo: () => import('./ilhas/Titulo.jsx'),
  malha: () => import('./ilhas/Malha.jsx'),
  indice: () => import('./ilhas/Indice.jsx'),
  moedas: () => import('./ilhas/Moedas.jsx'),
  etapas: () => import('./ilhas/Etapas.jsx'),
  pasta: () => import('./ilhas/Pasta.jsx'),
  quadro: () => import('./ilhas/Quadro.jsx')
};

const base = new URL('../../', import.meta.url).href;

const montar = async (el) => {
  const { default: Ilha } = await ILHAS[el.dataset.ilha]();
  const html = el.innerHTML;
  const texto = el.textContent.trim();
  createRoot(el).render(<Ilha {...el.dataset} base={base} html={html} texto={texto} />);
  el.dataset.pronta = '';
};

const perto = new IntersectionObserver((entradas) => {
  for (const { isIntersecting, target } of entradas) {
    if (!isIntersecting) continue;
    perto.unobserve(target);
    montar(target).catch((erro) => console.error('Não foi possível montar', target.dataset.ilha, erro));
  }
}, { rootMargin: '500px 0px' });
document.querySelectorAll('[data-ilha]').forEach((el) => perto.observe(el));

// Botões: o link do HTML continua valendo se o JavaScript falhar.
document.querySelectorAll('[data-botao]').forEach((link) => {
  const caixa = document.createElement('span');
  caixa.className = 'botao-caixa' + (link.classList.contains('btn-full') ? ' botao-largo' : '');
  const dados = {
    href: link.getAttribute('href') ?? undefined,
    target: link.getAttribute('target') ?? undefined,
    rel: link.getAttribute('rel') ?? undefined,
    id: link.id || undefined,
    tipo: link.dataset.botao,
    icone: link.dataset.icone,
    texto: link.textContent.trim()
  };
  link.replaceWith(caixa);
  createRoot(caixa).render(<Botao {...dados} />);
});
