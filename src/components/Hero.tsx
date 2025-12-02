import Link from 'next/link';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaUrl?: string;
  secondaryCtaText?: string;
  secondaryCtaUrl?: string;
  showTrustBadges?: boolean;
}

export function Hero({
  title,
  subtitle,
  ctaText = 'Get Cash Today',
  ctaUrl = '/apply',
  secondaryCtaText = 'Call (800) 555-1234',
  secondaryCtaUrl = 'tel:8005551234',
  showTrustBadges = true
}: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>{title}</h1>
          <p className="subheadline">{subtitle}</p>

          <div className="hero-cta">
            <Link href={ctaUrl} className="btn btn-accent btn-lg">
              {ctaText}
            </Link>
            <a href={secondaryCtaUrl} className="btn btn-outline btn-lg" style={{ color: 'white', borderColor: 'white' }}>
              {secondaryCtaText}
            </a>
          </div>

          {showTrustBadges && (
            <div className="trust-badges">
              <div className="trust-badge">
                <span className="trust-badge-icon">&#10003;</span>
                <span>State Licensed</span>
              </div>
              <div className="trust-badge">
                <span className="trust-badge-icon">&#128274;</span>
                <span>SSL Secure</span>
              </div>
              <div className="trust-badge">
                <span className="trust-badge-icon">&#11088;</span>
                <span>BBB Accredited</span>
              </div>
              <div className="trust-badge">
                <span className="trust-badge-icon">&#128222;</span>
                <span>24/7 Support</span>
              </div>
            </div>
          )}
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1560472355-536de3962603?w=600&h=400&fit=crop"
            alt="Customer getting cash with car title loan"
            style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)' }}
          />
        </div>
      </div>
    </section>
  );
}
