import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Contact Us - Get Help With Title Loans',
  description: 'Contact Poker Title Loans. Call us at (800) 555-1234 or find a location near you. We are here to help with your title loan needs.',
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[
        { label: 'Home', url: '/' },
        { label: 'Contact', url: '/contact' }
      ]} />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h1>Contact Poker Title Loans</h1>
            <p>We are here to help. Reach out to us with any questions about title loans.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
            {/* Contact Info */}
            <div className="service-card">
              <h2>Get In Touch</h2>

              <div style={{ marginTop: '1.5rem' }}>
                <h4 style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Phone</h4>
                <a
                  href="tel:8005551234"
                  style={{ fontSize: 'var(--text-2xl)', fontFamily: 'var(--font-mono)', color: 'var(--color-primary)', fontWeight: 700 }}
                >
                  (800) 555-1234
                </a>
                <p className="text-muted" style={{ marginTop: '0.5rem' }}>Available Mon-Sat, 9 AM - 6 PM</p>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <h4 style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Email</h4>
                <a
                  href="mailto:info@pokertitleloans.com"
                  style={{ fontSize: 'var(--text-lg)', color: 'var(--color-primary)' }}
                >
                  info@pokertitleloans.com
                </a>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <h4 style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Business Hours</h4>
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 3:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="service-card">
              <h2>Send Us a Message</h2>

              <form style={{ marginTop: '1.5rem' }}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" placeholder="Your name" required />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" placeholder="your@email.com" required />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" placeholder="(555) 555-5555" />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" placeholder="How can we help you?" rows={4} required></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-block btn-lg">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Find a Location Near You</h2>
            <p>Visit one of our locations in Florida or California</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
            <div className="service-card">
              <h3>&#127796; Florida Locations</h3>
              <p>Serving major cities across the Sunshine State</p>
              <Link href="/locations/florida" className="btn btn-outline" style={{ marginTop: '1rem', width: '100%' }}>
                View Florida Locations
              </Link>
            </div>

            <div className="service-card">
              <h3>&#9728; California Locations</h3>
              <p>Serving major cities across the Golden State</p>
              <Link href="/locations/california" className="btn btn-outline" style={{ marginTop: '1rem', width: '100%' }}>
                View California Locations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-narrow">
          <div className="cta-section">
            <h2>Need Cash Now?</h2>
            <p>Skip the wait - apply online and get approved in minutes.</p>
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
