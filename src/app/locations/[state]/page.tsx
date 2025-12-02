import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQ } from '@/components/FAQ';
import { getAllServices, getStateData, getStateCompliance, getAllStates } from '@/lib/data';

interface Props {
  params: Promise<{ state: string }>;
}

export async function generateStaticParams() {
  const states = getAllStates();
  return states.map((state) => ({
    state: state.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const stateData = getStateData(stateSlug);
  if (!stateData) return { title: 'State Not Found' };

  return {
    title: `Title Loans in ${stateData.name} - ${stateData.cities.length} Locations`,
    description: `Find title loans in ${stateData.name}. We have ${stateData.cities.length} locations across ${stateData.name}. Fast approval, same-day cash. Keep driving your car.`,
  };
}

export default async function StatePage({ params }: Props) {
  const { state: stateSlug } = await params;
  const stateData = getStateData(stateSlug);

  if (!stateData) {
    notFound();
  }

  const compliance = getStateCompliance(stateData.code);
  const services = getAllServices().slice(0, 4);

  const faqs = [
    {
      question: `Are title loans legal in ${stateData.name}?`,
      answer: compliance?.legalStatus?.isLegal
        ? `Yes, title loans are legal and regulated in ${stateData.name}. ${compliance.legalStatus.notes}`
        : `Title loans are regulated in ${stateData.name}. Contact us to learn more about the requirements.`
    },
    {
      question: `What are the interest rates for title loans in ${stateData.name}?`,
      answer: compliance?.regulations?.maxAPR || `Interest rates in ${stateData.name} are regulated by state law. Contact us for current rates.`
    },
    {
      question: `How do I apply for a title loan in ${stateData.name}?`,
      answer: `You can apply online or visit any of our ${stateData.cities.length} locations across ${stateData.name}. The process takes about 30 minutes.`
    },
    {
      question: `Can I keep driving my car with a title loan in ${stateData.name}?`,
      answer: `Yes! You keep full use of your vehicle during the loan period. We only hold the title as collateral - you keep the keys.`
    }
  ];

  return (
    <>
      <Breadcrumbs items={[
        { label: 'Home', url: '/' },
        { label: 'Locations', url: '/locations' },
        { label: stateData.name, url: `/locations/${stateSlug}` }
      ]} />

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Title Loans in {stateData.name}</h1>
            <p className="subheadline">
              Serving {stateData.cities.length} cities across {stateData.name}. Fast approval, same-day cash. Keep driving your car.
            </p>

            <div className="hero-cta">
              <a href="#cities" className="btn btn-accent btn-lg">Find Your City</a>
              <Link href="/apply" className="btn btn-outline btn-lg" style={{ color: 'white', borderColor: 'white' }}>
                Apply Now
              </Link>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&h=400&fit=crop"
              alt={`Title Loans in ${stateData.name}`}
              style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)' }}
            />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section">
        <div className="container-narrow">
          <h2>About Title Loans in {stateData.name}</h2>
          <p style={{ fontSize: 'var(--text-lg)', lineHeight: 1.8 }}>
            Poker Title Loans is proud to serve customers across {stateData.name} with fast, fair, and transparent title lending services.
            We are fully licensed and regulated by {compliance?.licensing?.regulatoryBody || `the ${stateData.name} state authorities`},
            ensuring your protection as a borrower.
          </p>
          <p style={{ fontSize: 'var(--text-lg)', lineHeight: 1.8 }}>
            Whether you need cash for an emergency, home repairs, medical bills, or any other reason,
            our {stateData.cities.length} locations across {stateData.name} are ready to help you get the money you need quickly.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Our Services in {stateData.name}</h2>
            <p>All services available at every {stateData.name} location</p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <div key={service.slug} className="service-card">
                <h3>{service.name}</h3>
                <p>{service.shortDescription}</p>
                <Link href={`/services/${service.slug}`} className="learn-more">
                  Learn More &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* State Compliance */}
      {compliance && (
        <section className="section">
          <div className="container-narrow">
            <div className="compliance-section">
              <h3>
                <span className="compliance-icon">&#9878;</span>
                {stateData.name} Title Loan Regulations
              </h3>
              <p>{compliance.cityPageContent?.intro || `Title loans in ${stateData.name} are regulated to protect consumers.`}</p>

              {compliance.cityPageContent?.keyPoints && (
                <ul>
                  {compliance.cityPageContent.keyPoints.slice(0, 5).map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              )}

              <p style={{ marginTop: '1rem' }}>
                <strong>Regulatory Body:</strong>{' '}
                <a
                  href={compliance.licensing?.regulatoryUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--color-primary)' }}
                >
                  {compliance.licensing?.regulatoryBody || `${stateData.name} State Authority`}
                </a>
              </p>

              {compliance.cityPageContent?.disclaimer && (
                <div className="disclaimer-box">
                  <p><strong>Important Notice:</strong> {compliance.cityPageContent.disclaimer}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Cities Grid */}
      <section className="section" id="cities" style={{ background: 'var(--color-elevated)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Cities We Serve in {stateData.name}</h2>
            <p>Click on a city to learn more about our services there</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '1rem',
            marginTop: '2rem'
          }}>
            {stateData.cities.map((city) => (
              <Link
                key={city.slug}
                href={`/locations/${stateSlug}/${city.slug}`}
                className="location-card"
              >
                <h4>{city.city}</h4>
                <p className="text-muted" style={{ marginBottom: 0 }}>{city.county} County</p>
                <span className="learn-more" style={{ marginTop: '0.5rem', display: 'inline-block' }}>
                  View Location &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-narrow">
          <FAQ
            items={faqs}
            title={`${stateData.name} Title Loan FAQ`}
            subtitle="Common questions from customers"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container-narrow">
          <div className="cta-section">
            <h2>Ready to Get Started in {stateData.name}?</h2>
            <p>Apply now or select your city above to find the nearest location.</p>
            <div className="cta-buttons">
              <Link href="/apply" className="btn btn-accent btn-lg">Apply Now</Link>
              <a href="tel:8005551234" className="btn btn-outline btn-lg" style={{ color: 'white', borderColor: 'white' }}>
                Call (800) 555-1234
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
