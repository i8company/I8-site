import Stepper, { Step } from '@/components/Stepper';

const ETAPAS = [
  { icone: 'chat-circle-dots', titulo: 'Conversa', texto: 'Você conta o que vende e como atende. Peça também o portfólio do seu nicho.' },
  { icone: 'file-text', titulo: 'Proposta', texto: 'Você recebe por escrito o que será feito, o preço e o prazo.' },
  { icone: 'signature', titulo: 'Contrato', texto: 'As duas partes assinam. Tempo de contrato, pagamento e rescisão ficam definidos ali.' },
  { icone: 'wrench', titulo: 'Implantação', texto: 'A i8 configura, você revisa e aprova antes de entrar no ar.' },
  { icone: 'headset', titulo: 'Acompanhamento', texto: 'O suporte segue pelo tempo do contrato.' }
];

export default function Etapas() {
  return (
    <Stepper
      className="etapas"
      width="100%"
      accentColor="#8f57ff"
      backButtonText="Voltar"
      nextButtonText="Próxima etapa"
      completeButtonText="Ver as regras"
      onFinalStepCompleted={() => document.querySelector('.indice a')?.click()}
      completedContent={<div className="etapa"><h2>É assim que um projeto começa</h2><p>As regras de cada etapa estão logo abaixo.</p></div>}
    >
      {ETAPAS.map((e) => (
        <Step key={e.titulo}>
          <div className="etapa">
            <i className={`ph-fill ph-${e.icone}`} aria-hidden="true" />
            <h2>{e.titulo}</h2>
            <p>{e.texto}</p>
          </div>
        </Step>
      ))}
    </Stepper>
  );
}
