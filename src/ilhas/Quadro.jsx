import { useEffect, useRef, useState } from 'react';
import RubberSegment from '@/components/RubberSegment';
import SpotlightCard from '@/components/SpotlightCard';
import StatusMark from '@/components/StatusMark';
import { semMovimento, usarVisivel } from './usarVisivel.js';

const QUADROS = {
  termos: {
    rotulo: 'Escolha de quem é a responsabilidade',
    abas: {
      'A i8 cuida': [
        ['done', 'Manter o app e o site funcionando'],
        ['done', 'Mostrar o preço antes de cobrar'],
        ['done', 'Devolver as moedas do vídeo que falhar'],
        ['done', 'Proteger os dados da sua conta']
      ],
      'Você cuida': [
        ['done', 'Informar dados verdadeiros'],
        ['done', 'Guardar a sua senha'],
        ['done', 'Revisar o roteiro antes de gerar'],
        ['done', 'Usar só marcas e imagens que pode usar']
      ]
    }
  },
  cookies: {
    rotulo: 'Escolha o endereço',
    abas: {
      'No site': [
        ['cancelled', 'Cookies de anúncio'],
        ['cancelled', 'Cookies de medição de visitas'],
        ['cancelled', 'Cookies de login']
      ],
      'No App I8': [
        ['done', 'Cookies de login, para manter você na conta'],
        ['cancelled', 'Cookies de anúncio'],
        ['cancelled', 'Cookies de medição de visitas']
      ]
    }
  }
};

export default function Quadro({ tema }) {
  const { rotulo, abas } = QUADROS[tema];
  const nomes = Object.keys(abas);
  const raiz = useRef(null);
  const visivel = usarVisivel(raiz);
  const [aba, setAba] = useState(nomes[0]);
  const [vistos, setVistos] = useState(semMovimento() ? 9 : 0);
  const linhas = abas[aba];

  useEffect(() => {
    if (!visivel || vistos >= linhas.length) return undefined;
    const t = setTimeout(() => setVistos(vistos + 1), 380);
    return () => clearTimeout(t);
  }, [visivel, vistos, linhas]);

  return (
    <div ref={raiz}>
      <SpotlightCard className="quadro" spotlightColor="#c9a6ff" intensity={0.25} spotlightSize={380} borderGlow={0.9}>
        <RubberSegment
          aria-label={rotulo}
          items={nomes}
          value={aba}
          onChange={(nova) => {
            setAba(nova);
            setVistos(semMovimento() ? 9 : 0);
          }}
          size="lg"
          trackColor="#140c26"
          thumbColor="#c9a6ff"
          textColor="#f4f0fa"
          activeTextColor="#1d1034"
        />
        <ul>
          {linhas.map(([estado, texto], i) => (
            <li key={aba + texto}>
              <StatusMark status={i < vistos ? estado : 'running'} size={28} color="#a095b3" doneColor="#3ddc97" />
              <span>{texto}{tema === 'cookies' && <small>{estado === 'done' ? 'Usamos' : 'Não usamos'}</small>}</span>
            </li>
          ))}
        </ul>
      </SpotlightCard>
    </div>
  );
}
