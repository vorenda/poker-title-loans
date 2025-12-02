import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'About Us - Licensed Title Loan Provider',
  description: 'Learn about Poker Title Loans. We are a licensed and regulated title loan provider serving Florida and California. Fast, fair, and transparent lending.',
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[
        { label: 'Home', url: '/' },
        { label: 'About', url: '/about' }
      ]} />

      <section className="section">
        <div className="container-narrow">
          <h1>About Poker Title Loans</h1>

          <p style={{ fontSize: 'var(--text-lg)', lineHeight: 1.8, marginTop: '2rem' }}>
            Poker Title Loans is a licensed and regulated title loan provider serving customers across Florida and California.
            Since our founding, we have been committed to providing fast, fair, and transparent lending services to help people
            access the cash they need when they need it most.
          </p>

          <h2 style={{ marginTop: '3rem' }}>Our Mission</h2>
          <p style={{ fontSize: 'var(--text-lg)', lineHeight: 1.8 }}>
            Our mission is simple: to provide quick access to cash for people who need it, with clear terms, fair rates,
            and excellent customer service. We believe in treating every customer with respect and helping them understand
            their options before making a decision.
          </p>

          <h2 style={{ marginTop: '3rem' }}>Why Choose Us?</h2>
          <div className="benefits-grid" style={{ marginTop: '1.5rem' }}>
            <div className="benefit-card">
              <div className="benefit-icon">&#128203;</div>
              <h3>State Licensed</h3>
              <p>We are fully licensed and regulated in Florida and California, ensuring your protection as a borrower.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">&#128483;</div>
              <h3>Transparent Pricing</h3>
              <p>No hidden fees or surprises. We clearly explain all terms and costs before you sign anything.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">&#9889;</div>
              <h3>Fast Service</h3>
              <p>Get approved in as little as 30 minutes and receive your cash the same day you apply.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">&#129309;</div>
              <h3>Customer First</h3>
              <p>Our team is dedicated to helping you find the right solution for your financial needs.</p>
            </div>
          </div>

          <h2 style={{ marginTop: '3rem' }}>Our Values</h2>
          <ul style={{ fontSize: 'var(--text-lg)', lineHeight: 2, marginTop: '1.5rem', paddingLeft: '1.5rem' }}>
            <li><strong>Integrity:</strong> We do what we say and say what we do.</li>
            <li><strong>Transparency:</strong> No hidden fees, no surprises, no fine print tricks.</li>
            <li><strong>Respect:</strong> We treat every customer with dignity and understanding.</li>
            <li><strong>Speed:</strong> We value your time and work quickly to serve you.</li>
            <li><strong>Compliance:</strong> We follow all state and federal regulations to protect you.</li>
          </ul>

          <h2 style={{ marginTop: '3rem' }}>Serving Florida & California</h2>
          <p style={{ fontSize: 'var(--text-lg)', lineHeight: 1.8 }}>
            With locations across Florida and California, we are proud to serve communities in both states.
            Our team understands the local regulations and requirements in each state, ensuring you receive
            compliant and fair service no matter where you are.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container-narrow">
          <div className="cta-section">
            <h2>Ready to Get Started?</h2>
            <p>Apply now or find a location near you.</p>
            <div className="cta-buttons">
              <Link href="/apply" className="btn btn-accent btn-lg">Apply Now</Link>
              <Link href="/locations" className="btn btn-outline btn-lg" style={{ color: 'white', borderColor: 'white' }}>
                Find Locations
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
