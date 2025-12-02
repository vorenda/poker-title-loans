import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQ } from '@/components/FAQ';
import { getAllServices, getService } from '@/lib/data';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const services = getAllServices();
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: 'Service Not Found' };

  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const allServices = getAllServices();
  const relatedServices = allServices.filter(s => s.slug !== slug).slice(0, 3);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.longDescription,
    "provider": {
      "@type": "FinancialService",
      "name": "Poker Title Loans",
      "url": "https://pokertitleloans.com"
    },
    "areaServed": [
      { "@type": "State", "name": "Florida" },
      { "@type": "State", "name": "California" }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <Breadcrumbs items={[
        { label: 'Home', url: '/' },
        { label: 'Services', url: '/services' },
        { label: service.name, url: `/services/${slug}` }
      ]} />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>{service.name}</h1>
            <p className="subheadline">{service.shortDescription}</p>

            <div className="hero-cta">
              <Link href="/apply" className="btn btn-accent btn-lg">Apply Now</Link>
              <a href="tel:8005551234" className="btn btn-outline btn-lg" style={{ color: 'white', borderColor: 'white' }}>
                Call (800) 555-1234
              </a>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1560472355-536de3962603?w=600&h=400&fit=crop"
              alt={service.name}
              style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)' }}
            />
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="section">
        <div className="container-narrow">
          <h2>What Are {service.name}?</h2>
          <p style={{ fontSize: 'var(--text-lg)', lineHeight: 1.8 }}>{service.longDescription}</p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Benefits of {service.name}</h2>
          </div>

          <div className="benefits-grid">
            {service.benefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">&#10003;</div>
                <h3>{benefit}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Get your {service.name.toLowerCase()} in 3 simple steps</p>
          </div>

          <div className="steps-container">
            {service.howItWorks.map((step) => (
              <div key={step.step} className="step-card">
                <div className="step-number">{step.step}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container-narrow">
          <h2>Requirements</h2>
          <p>To qualify for {service.name.toLowerCase()}, you will need:</p>

          <ul style={{ marginTop: '1.5rem', paddingLeft: '1.5rem' }}>
            {service.eligibility.map((req, index) => (
              <li key={index} style={{ padding: '0.5rem 0', fontSize: 'var(--text-lg)' }}>{req}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-narrow">
          <FAQ
            items={service.faq}
            title={`${service.name} FAQ`}
            subtitle={`Common questions about ${service.name.toLowerCase()}`}
          />
        </div>
      </section>

      {/* Related Services */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Related Services</h2>
            <p>You might also be interested in</p>
          </div>

          <div className="services-grid">
            {relatedServices.map((related) => (
              <div key={related.slug} className="service-card">
                <h3>{related.name}</h3>
                <p>{related.shortDescription}</p>
                <Link href={`/services/${related.slug}`} className="learn-more">
                  Learn More &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Find Location CTA */}
      <section className="section">
        <div className="container-narrow">
          <div className="cta-section">
            <h2>Get {service.name} Near You</h2>
            <p>Find a Poker Title Loans location in Florida or California</p>
            <div className="cta-buttons">
              <Link href="/locations" className="btn btn-accent btn-lg">Find Locations</Link>
              <Link href="/apply" className="btn btn-outline btn-lg" style={{ color: 'white', borderColor: 'white' }}>
                Apply Online
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
