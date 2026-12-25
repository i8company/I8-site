import PillNav from '@/components/PillNav';

export default function Menu({ base }) {
  const inicio = location.pathname.endsWith('/') && document.getElementById('capa') ? '' : base;
  const itens = [
    { label: 'App I8', href: 'https://app.i8company.com' },
    { label: 'Chatbot', href: `${base}chat/` },
    { label: 'CRM', href: `${base}crm/` },
    { label: 'Automações', href: `${base}automacoes/` },
    { label: 'Sites', href: `${base}sites/` },
    { label: 'Planos', href: `${inicio}#planos` }
  ];
  const atual = itens.find((i) => i.href.startsWith(base) && i.href !== base && location.href.startsWith(i.href));
  return <PillNav items={itens} activeHref={atual?.href ?? ''} defaultActiveIndex={-1} collapse="never" ariaLabel="Principal" intro={false} />;
}
