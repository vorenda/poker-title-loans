import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CityHero } from '@/components/CityHero';
import { LocalProof } from '@/components/LocalProof';
import { StateCompliance } from '@/components/StateCompliance';
import { NAP } from '@/components/NAP';
import { FAQ } from '@/components/FAQ';
import { TestimonialCard } from '@/components/TestimonialCard';
import { getCityPage, getAllCityPages, getAllServices } from '@/lib/data';

interface Props {
  params: Promise<{ state: string; city: string }>;
}

export async function generateStaticParams() {
  const cityPages = getAllCityPages();
  return cityPages.map((page) => ({
    state: page.stateSlug,
    city: page.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: stateSlug, city: citySlug } = await params;
  const cityPage = getCityPage(stateSlug, citySlug);

  if (!cityPage) return { title: 'City Not Found' };

  return {
    title: cityPage.seo.title,
    description: cityPage.seo.metaDescription,
    keywords: cityPage.seo.keywords,
  };
}

export default async function CityPage({ params }: Props) {
  const { state: stateSlug, city: citySlug } = await params;
  const cityPage = getCityPage(stateSlug, citySlug);

  if (!cityPage) {
    notFound();
  }

  const services = getAllServices().slice(0, 4);

  // Schema markup for FinancialService
  const schemaData = cityPage.schema;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <Breadcrumbs items={cityPage.breadcrumbs} />

      {/* City Hero */}
      <CityHero
        cityName={cityPage.city}
        stateCode={cityPage.stateCode}
        h1={cityPage.hero.h1}
        subheadline={cityPage.hero.subheadline}
        ctaText={cityPage.hero.ctaText}
        ctaUrl={cityPage.hero.ctaUrl}
        phone={cityPage.hero.ctaPhone || cityPage.nap?.phone || '(800) 555-1234'}
      />

      {/* Local Proof Section */}
      <section className="section">
        <div className="container">
          <LocalProof
            cityName={cityPage.city}
            stateCode={cityPage.stateCode}
            directions={cityPage.localProof?.directions || ''}
            landmarks={cityPage.localProof?.landmarks || []}
            highways={cityPage.localProof?.highways || []}
            exits={cityPage.localProof?.exits || []}
            neighboringTowns={cityPage.localProof?.neighboringTowns || []}
            county={cityPage.county || ''}
          />
        </div>
      </section>

      {/* Services Available */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container">
          <div className="section-header">
            <h2>{cityPage.productLinks.headline}</h2>
            <p>{cityPage.productLinks.intro}</p>
          </div>

          <div className="services-grid">
            {cityPage.productLinks.services.map((service) => (
              <div key={service.slug} className="service-card">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <Link href={service.url} className="learn-more">
                  {service.anchorText} &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* State Compliance (YMYL) */}
      <section className="section">
        <div className="container-narrow">
          <StateCompliance
            stateName={cityPage.state}
            headline={cityPage.stateCompliance.headline}
            intro={cityPage.stateCompliance.intro}
            keyPoints={cityPage.stateCompliance.keyPoints}
            regulatoryBody={cityPage.stateCompliance.regulatoryBody}
            regulatoryUrl={cityPage.stateCompliance.regulatoryUrl}
            disclaimer={cityPage.stateCompliance.disclaimer}
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Get Your Title Loan in {cityPage.city}</h2>
            <p>Our simple process works the same at all locations</p>
          </div>

          <div className="steps-container">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Apply Online or Visit Us</h3>
              <p>Fill out our quick application online or stop by our {cityPage.city} location{cityPage.localProof?.landmarks?.[0] ? ` near ${cityPage.localProof.landmarks[0]}` : ''}. Takes less than 5 minutes.</p>
            </div>

            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Get Approved Fast</h3>
              <p>Most {cityPage.city} residents get approved within 30 minutes. We will assess your vehicle&apos;s value and provide your loan amount.</p>
            </div>

            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Drive Away With Cash</h3>
              <p>Get your cash the same day. Keep driving your car while you repay your loan. It is that simple!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {cityPage.localReviews && cityPage.localReviews.placeholder && cityPage.localReviews.placeholder.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>{cityPage.localReviews.headline || `What ${cityPage.city} Customers Say`}</h2>
              <p>See what your neighbors are saying about Poker Title Loans</p>
            </div>

            <div className="testimonials-grid">
              {cityPage.localReviews.placeholder.map((review, index) => (
                <TestimonialCard
                  key={index}
                  name={review.name}
                  location={`${cityPage.city}, ${cityPage.stateCode}`}
                  rating={review.rating}
                  text={review.text}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NAP Section */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container-narrow">
          <NAP
            name={cityPage.nap?.name || `Poker Title Loans - ${cityPage.city}`}
            street={cityPage.nap?.street || ''}
            city={cityPage.nap?.city || cityPage.city}
            state={cityPage.nap?.state || cityPage.stateCode}
            zip={cityPage.nap?.zip || ''}
            phone={cityPage.nap?.phone || '(800) 555-1234'}
            hours={cityPage.localProof?.hours || {}}
          />
        </div>
      </section>

      {/* Nearby Locations */}
      {cityPage.nearbyLocations && cityPage.nearbyLocations.cities && cityPage.nearbyLocations.cities.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>{cityPage.nearbyLocations.headline || `Also Serving Nearby ${cityPage.state} Communities`}</h2>
              <p>{cityPage.nearbyLocations.intro || `Can't make it to our ${cityPage.city} location? We also serve these nearby communities:`}</p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginTop: '2rem'
            }}>
              {cityPage.nearbyLocations.cities.map((nearby) => (
                <Link
                  key={nearby.slug}
                  href={nearby.url}
                  className="location-card"
                >
                  <h4>{nearby.name}</h4>
                  <p className="text-muted" style={{ marginBottom: 0 }}>{nearby.distanceMiles} miles away</p>
                </Link>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <Link href={`/locations/${stateSlug}`} className="btn btn-outline">
                View All {cityPage.state} Locations
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container-narrow">
          <FAQ
            items={cityPage.faq}
            title={`Title Loan FAQs for ${cityPage.city}`}
            subtitle={`Common questions from ${cityPage.city} residents`}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-narrow">
          <div className="cta-section">
            <h2>{cityPage.ctaSection?.headline || `Ready to Get Cash in ${cityPage.city}?`}</h2>
            <p>{cityPage.ctaSection?.subheadline || `Visit our ${cityPage.city} location or apply online right now`}</p>
            <div className="cta-buttons">
              <Link
                href={cityPage.ctaSection?.primaryCta?.url || cityPage.hero?.ctaUrl || '/apply'}
                className="btn btn-accent btn-lg"
              >
                {cityPage.ctaSection?.primaryCta?.text || cityPage.hero?.ctaText || 'Apply Now'}
              </Link>
              <a
                href={cityPage.ctaSection?.secondaryCta?.url || `tel:${cityPage.nap?.formattedPhone || '+18005551234'}`}
                className="btn btn-outline btn-lg"
                style={{ color: 'white', borderColor: 'white' }}
              >
                {cityPage.ctaSection?.secondaryCta?.text || `Call ${cityPage.nap?.phone || '(800) 555-1234'}`}
              </a>
            </div>
            <p style={{ marginTop: '1rem', opacity: 0.8 }}>
              {cityPage.ctaSection?.address || cityPage.nap?.formattedAddress || `${cityPage.city}, ${cityPage.stateCode}`}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
