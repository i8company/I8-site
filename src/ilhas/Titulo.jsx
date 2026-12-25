import SplitText from '@/components/SplitText';

export default function Titulo({ texto, alinhar = 'left' }) {
  return <SplitText text={texto} tag="span" splitType="words" delay={55} duration={0.9} effect="rise" textAlign={alinhar} threshold={0.1} rootMargin="-40px" />;
}
