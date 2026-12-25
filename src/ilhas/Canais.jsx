import LogoLoop from '@/components/LogoLoop';

const CANAIS = [
  ['whatsapp-logo', 'WhatsApp'],
  ['instagram-logo', 'Instagram'],
  ['messenger-logo', 'Messenger'],
  ['facebook-logo', 'Facebook'],
  ['meta-logo', 'Meta Ads'],
  ['google-logo', 'Google Ads'],
  ['tiktok-logo', 'TikTok'],
  ['youtube-logo', 'YouTube']
].map(([icone, title]) => ({
  title,
  node: (
    <span className="canal">
      <i className={`ph-fill ph-${icone}`} aria-hidden="true" />
      {title}
    </span>
  )
}));

export default function Canais() {
  return <LogoLoop logos={CANAIS} speed={60} gap={64} logoHeight={34} pauseOnHover fadeOut ariaLabel="Canais que a i8 usa" />;
}
