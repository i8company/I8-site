import { useRef } from 'react';
import ShapeGrid from '@/components/ShapeGrid';
import { semMovimento, usarVisivel } from './usarVisivel.js';

const TONS = {
  escuro: { lineColor: '#3b2766', hoverColor: '#c9a6ff', hoverFillColor: '#7a3ff2' },
  forte: { lineColor: '#6a3fd4', hoverColor: '#ffffff', hoverFillColor: '#9a6bff' }
};

/** Fundo de hexágonos das áreas roxas: acende por onde o mouse passa. */
export default function Malha({ tom = 'escuro' }) {
  const raiz = useRef(null);
  const visivel = usarVisivel(raiz);
  return (
    <div ref={raiz} className="malha">
      <ShapeGrid
        shape="hexagon"
        cellSize={innerWidth < 992 ? 46 : 62}
        direction="up"
        speed={0.25}
        {...TONS[tom]}
        fillOpacity={0.45}
        twinkle={0.35}
        fade={0.7}
        paused={!visivel || semMovimento()}
      />
    </div>
  );
}
