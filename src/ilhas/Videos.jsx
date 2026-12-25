import { useEffect, useRef, useState } from 'react';
import CircularCarousel from '@/components/CircularCarousel';
import { semMovimento, usarVisivel } from './usarVisivel.js';

const VIDEOS = [
  ['anuncio', 'Promoção da semana'],
  ['padaria-3d', 'Padaria'],
  ['chuva', 'História com final'],
  ['loja-3d', 'Loja de roupas'],
  ['cozinha', 'Restaurante'],
  ['mar', 'Personagem que narra'],
  ['blocos', 'Explicação rápida'],
  ['oficina', 'Oficina'],
  ['fazenda-3d', 'Produtor rural'],
  ['bobo', 'Conto curto'],
  ['tutorial', 'Passo a passo'],
  ['loja', 'Vitrine']
];

export default function Videos({ base }) {
  const raiz = useRef(null);
  const visivel = usarVisivel(raiz);
  const [largura, setLargura] = useState(() => (innerWidth < 700 ? 190 : innerWidth < 992 ? 250 : 200));
  const itens = useRef(VIDEOS.map(([nome, title]) => ({ src: `${base}assets/app/${nome}.webp`, video: `${base}assets/app/${nome}.mp4`, title, alt: title }))).current;

  useEffect(() => {
    const ajustar = () => setLargura(innerWidth < 700 ? 190 : innerWidth < 992 ? 250 : 200);
    addEventListener('resize', ajustar);
    return () => removeEventListener('resize', ajustar);
  }, []);

  // Só os vídeos de frente tocam; os de trás ficam parados na capa.
  const [frente, setFrente] = useState(0);
  useEffect(() => {
    if (semMovimento()) return;
    raiz.current.querySelectorAll('[data-cc-index]').forEach((carta) => {
      const distancia = Math.abs(Number(carta.dataset.ccIndex) - frente);
      const toca = visivel && Math.min(distancia, VIDEOS.length - distancia) <= 1;
      carta.querySelectorAll('video').forEach((v) => (toca ? v.play().catch(() => {}) : v.pause()));
    });
  }, [visivel, frente]);

  return (
    <div className="videos-cena" ref={raiz}>
      <CircularCarousel items={itens} onChange={(a, b) => setFrente(typeof a === "number" ? a : b)} preset="cylinder" curve={0} tilt={-4} perspective={1500} cardWidth={largura} aspectRatio={9 / 16} gap={40} speed={12} autoplay="drift" intro="rise" cornerRadius={22} depthFade={0.6} fadeColor="#4a1fb0" innerShade={0.45} captions />
    </div>
  );
}
