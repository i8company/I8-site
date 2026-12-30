import { useRef } from 'react';
import ShapeGrid from '@/components/ShapeGrid';
import { semMovimento, usarVisivel } from './usarVisivel.js';

/** Fundo de hexágonos das políticas: acende por onde o mouse passa. */
export default function Malha() {
  const raiz = useRef(null);
  const visivel = usarVisivel(raiz);
  return (
    <div ref={raiz} className="malha">
      <ShapeGrid
        shape="hexagon"
        cellSize={innerWidth < 992 ? 46 : 62}
        direction="up"
        speed={0.25}
        lineColor="#3b2766"
        hoverColor="#c9a6ff"
        hoverFillColor="#7a3ff2"
        fillOpacity={0.45}
        twinkle={0.35}
        fade={0.7}
        paused={!visivel || semMovimento()}
      />
    </div>
  );
}
