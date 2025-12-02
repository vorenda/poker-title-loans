import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { getAllStates, getCityPagesByState } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Locations - Find Title Loans Near You',
  description: 'Find Poker Title Loans locations in Florida and California. Fast approval, same-day cash. Visit us today or apply online.',
};

export default function LocationsPage() {
  const states = getAllStates();
  const floridaCities = getCityPagesByState('florida');
  const californiaCities = getCityPagesByState('california');

  return (
    <>
      <Breadcrumbs items={[
        { label: 'Home', url: '/' },
        { label: 'Locations', url: '/locations' }
      ]} />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h1>Find a Poker Title Loans Location</h1>
            <p>We proudly serve customers across Florida and California</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
            {/* Florida */}
            <div className="service-card">
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>&#127796;</span> Florida
              </h2>
              <p>Serving {floridaCities.length} cities across the Sunshine State</p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '0.75rem',
                marginTop: '1.5rem'
              }}>
                {floridaCities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/locations/florida/${city.slug}`}
                    className="location-card"
                    style={{ padding: '1rem' }}
                  >
                    <h4 style={{ marginBottom: '0.25rem' }}>{city.city}</h4>
                    <p className="text-muted" style={{ fontSize: 'var(--text-sm)', marginBottom: 0 }}>
                      {city.county} County
                    </p>
                  </Link>
                ))}
              </div>

              <Link
                href="/locations/florida"
                className="btn btn-primary"
                style={{ marginTop: '1.5rem', width: '100%' }}
              >
                View All Florida Locations
              </Link>
            </div>

            {/* California */}
            <div className="service-card">
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>&#9728;</span> California
              </h2>
              <p>Serving {californiaCities.length} cities across the Golden State</p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '0.75rem',
                marginTop: '1.5rem'
              }}>
                {californiaCities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/locations/california/${city.slug}`}
                    className="location-card"
                    style={{ padding: '1rem' }}
                  >
                    <h4 style={{ marginBottom: '0.25rem' }}>{city.city}</h4>
                    <p className="text-muted" style={{ fontSize: 'var(--text-sm)', marginBottom: 0 }}>
                      {city.county} County
                    </p>
                  </Link>
                ))}
              </div>

              <Link
                href="/locations/california"
                className="btn btn-primary"
                style={{ marginTop: '1.5rem', width: '100%' }}
              >
                View All California Locations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container-narrow">
          <div className="cta-section">
            <h2>Cannot Find Your City?</h2>
            <p>Apply online and we will help you find the nearest location or process your application remotely.</p>
            <div className="cta-buttons">
              <Link href="/apply" className="btn btn-accent btn-lg">Apply Online</Link>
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
