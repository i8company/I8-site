import TiltedCard from '@/components/TiltedCard';

export default function Vitrine({ base, imagem, descricao }) {
  return (
    <TiltedCard
      imageSrc={`${base}${imagem.replace('../', '')}`}
      altText={descricao}
      containerHeight="100%"
      containerWidth="100%"
      imageHeight="100%"
      imageWidth="100%"
      rotateAmplitude={11}
      scaleOnHover={1.03}
      showTooltip={false}
      radius={20}
      glare={0.45}
      floating
    />
  );
}
