import StarBorder from '@/components/StarBorder';
import SpecularButton from '@/components/SpecularButton';

const Conteudo = ({ texto, icone }) => (
  <span className="bt-linha">
    {icone && <i className={`ph-fill ph-${icone}`} aria-hidden="true" />}
    <span className="bt-rolo">
      <span>{texto}</span>
      <span aria-hidden="true">{texto}</span>
    </span>
    <i className="ph-bold ph-arrow-right bt-seta" aria-hidden="true" />
  </span>
);

export function Botao({ texto, icone, tipo, ...link }) {
  if (tipo === 'vidro')
    return (
      <SpecularButton
        as="a"
        className="bt"
        radius={16}
        tint="#b9a2ea"
        tintOpacity={0.14}
        blur={8}
        lineColor="#ffffff"
        baseColor="#7a62b0"
        intensity={1.2}
        idleIntensity={0.6}
        autoAnimate
        {...link}
      >
        <Conteudo texto={texto} icone={icone} />
      </SpecularButton>
    );
  return (
    <StarBorder
      as="a"
      className="bt bt-forte"
      radius={16}
      thickness={1.5}
      color="#ffffff"
      trailColor="#c9a6ff"
      glow={0.9}
      sparkle
      duration={5}
      backgroundColor="#7a3ff2"
      textColor="#ffffff"
      borderColor="rgba(255,255,255,.22)"
      {...link}
    >
      <Conteudo texto={texto} icone={icone} />
    </StarBorder>
  );
}
