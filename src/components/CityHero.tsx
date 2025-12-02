import Link from 'next/link';

interface CityHeroProps {
  cityName: string;
  stateCode: string;
  h1: string;
  subheadline: string;
  ctaText: string;
  ctaUrl: string;
  phone: string;
}

export function CityHero({
  cityName,
  stateCode,
  h1,
  subheadline,
  ctaText,
  ctaUrl,
  phone
}: CityHeroProps) {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>{h1}</h1>
          <p className="subheadline">{subheadline}</p>

          <div className="hero-cta">
            <Link href={ctaUrl} className="btn btn-accent btn-lg">
              {ctaText}
            </Link>
            <a
              href={`tel:${phone.replace(/[^0-9]/g, '')}`}
              className="btn btn-outline btn-lg"
              style={{ color: 'white', borderColor: 'white' }}
            >
              Call {phone}
            </a>
          </div>

          <div className="trust-badges">
            <div className="trust-badge">
              <span className="trust-badge-icon">&#10003;</span>
              <span>{stateCode} Licensed</span>
            </div>
            <div className="trust-badge">
              <span className="trust-badge-icon">&#128274;</span>
              <span>SSL Secure</span>
            </div>
            <div className="trust-badge">
              <span className="trust-badge-icon">&#9200;</span>
              <span>30-Min Approval</span>
            </div>
            <div className="trust-badge">
              <span className="trust-badge-icon">&#128663;</span>
              <span>Keep Your Car</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src={`https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&h=400&fit=crop`}
            alt={`Poker Title Loans location in ${cityName}, ${stateCode}`}
            style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)' }}
          />
        </div>
      </div>
    </section>
  );
}
