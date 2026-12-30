import Folder from '@/components/Folder';

const FOLHAS = [
  { title: 'Contato', description: 'Nome, e-mail, telefone e empresa que você informa no formulário.' },
  { title: 'Conta no app', description: 'E-mail de acesso, saldo e extrato de moedas.' },
  { title: 'Criações', description: 'Roteiros, imagens e vídeos que você faz no App I8.' }
].map(({ title, description }) => ({ title, content: <div className="folha"><strong>{title}</strong><span>{description}</span></div> }));

export default function Pasta() {
  return (
    <div className="pasta">
      <Folder items={FOLHAS} label="Seus dados" color="#7a3ff2" paperColor="#f6f1ff" size={innerWidth < 640 ? 0.95 : 1.2} />
      <p>Clique na pasta para ver o que a i8 guarda</p>
    </div>
  );
}
