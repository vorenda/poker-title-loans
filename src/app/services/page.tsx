import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ServiceCard } from '@/components/ServiceCard';
import { getAllServices } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Title Loan Services | Poker Title Loans',
  description: 'Auto, truck, motorcycle title loans & more. Fast approval in FL & CA. Keep your car. Apply now!',
};

export default function ServicesPage() {
  const services = getAllServices();

  return (
    <>
      <Breadcrumbs items={[
        { label: 'Home', url: '/' },
        { label: 'Services', url: '/services' }
      ]} />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h1>Our Title Loan Services</h1>
            <p>Flexible loan options to meet your financial needs. All services available in Florida and California.</p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                name={service.name}
                slug={service.slug}
                icon={service.icon}
                description={service.shortDescription}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container">
          <div className="section-header">
            <h2>How Our Title Loans Work</h2>
            <p>Simple process, fast results</p>
          </div>

          <div className="steps-container">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Apply</h3>
              <p>Fill out our simple application online or visit one of our locations. Takes less than 5 minutes.</p>
            </div>

            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Get Approved</h3>
              <p>We assess your vehicle and approve your loan within 30 minutes. No credit check required.</p>
            </div>

            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Get Cash</h3>
              <p>Receive your cash the same day. Keep driving your vehicle while you repay.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-narrow">
          <div className="cta-section">
            <h2>Ready to Get Started?</h2>
            <p>Apply now and get approved in minutes.</p>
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
