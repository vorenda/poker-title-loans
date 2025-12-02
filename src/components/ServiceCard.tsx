import Link from 'next/link';

interface ServiceCardProps {
  name: string;
  slug: string;
  icon: string;
  description: string;
}

const iconMap: Record<string, string> = {
  car: '\uD83D\uDE97',
  truck: '\uD83D\uDE99',
  motorcycle: '\uD83C\uDFCD',
  refresh: '\uD83D\uDD04',
  clock: '\u23F1',
  check: '\u2714',
  laptop: '\uD83D\uDCBB',
  alert: '\u26A1'
};

export function ServiceCard({ name, slug, icon, description }: ServiceCardProps) {
  return (
    <div className="service-card">
      <div className="service-icon">{iconMap[icon] || '\uD83D\uDE97'}</div>
      <h3>{name}</h3>
      <p>{description}</p>
      <Link href={`/services/${slug}`} className="learn-more">
        Learn More &rarr;
      </Link>
    </div>
  );
}
