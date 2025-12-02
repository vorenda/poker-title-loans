import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Apply for a Title Loan - Fast Approval',
  description: 'Apply for a title loan online. Get approved in 30 minutes. Keep driving your car. Serving Florida and California.',
};

export default function ApplyPage() {
  return (
    <>
      <Breadcrumbs items={[
        { label: 'Home', url: '/' },
        { label: 'Apply', url: '/apply' }
      ]} />

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem', alignItems: 'start' }}>
            {/* Application Form */}
            <div>
              <h1>Apply for a Title Loan</h1>
              <p style={{ fontSize: 'var(--text-lg)', marginBottom: '2rem' }}>
                Fill out this quick application to get started. Most applications are approved within 30 minutes.
              </p>

              <form className="contact-form">
                <h3 style={{ marginBottom: '1rem' }}>Personal Information</h3>

                <div className="form-group">
                  <label htmlFor="firstName">First Name *</label>
                  <input type="text" id="firstName" name="firstName" required />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Last Name *</label>
                  <input type="text" id="lastName" name="lastName" required />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input type="email" id="email" name="email" required />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input type="tel" id="phone" name="phone" placeholder="(555) 555-5555" required />
                </div>

                <div className="form-group">
                  <label htmlFor="state">State *</label>
                  <select id="state" name="state" required>
                    <option value="">Select your state</option>
                    <option value="FL">Florida</option>
                    <option value="CA">California</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="city">City *</label>
                  <input type="text" id="city" name="city" required />
                </div>

                <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Vehicle Information</h3>

                <div className="form-group">
                  <label htmlFor="vehicleYear">Vehicle Year *</label>
                  <input type="number" id="vehicleYear" name="vehicleYear" placeholder="2020" required />
                </div>

                <div className="form-group">
                  <label htmlFor="vehicleMake">Vehicle Make *</label>
                  <input type="text" id="vehicleMake" name="vehicleMake" placeholder="Honda" required />
                </div>

                <div className="form-group">
                  <label htmlFor="vehicleModel">Vehicle Model *</label>
                  <input type="text" id="vehicleModel" name="vehicleModel" placeholder="Accord" required />
                </div>

                <div className="form-group">
                  <label htmlFor="vehicleMileage">Estimated Mileage</label>
                  <input type="number" id="vehicleMileage" name="vehicleMileage" placeholder="50000" />
                </div>

                <div className="form-group">
                  <label htmlFor="loanAmount">Desired Loan Amount *</label>
                  <select id="loanAmount" name="loanAmount" required>
                    <option value="">Select amount</option>
                    <option value="1000-2500">$1,000 - $2,500</option>
                    <option value="2500-5000">$2,500 - $5,000</option>
                    <option value="5000-10000">$5,000 - $10,000</option>
                    <option value="10000-25000">$10,000 - $25,000</option>
                    <option value="25000+">$25,000+</option>
                  </select>
                </div>

                <div className="form-group" style={{ marginTop: '1.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'start', gap: '0.5rem', cursor: 'pointer' }}>
                    <input type="checkbox" name="consent" required style={{ marginTop: '0.25rem', width: 'auto' }} />
                    <span style={{ fontSize: 'var(--text-sm)' }}>
                      I agree to be contacted by Poker Title Loans regarding my application.
                      I have read and agree to the <Link href="/privacy-policy" style={{ color: 'var(--color-primary)' }}>Privacy Policy</Link> and{' '}
                      <Link href="/terms-of-service" style={{ color: 'var(--color-primary)' }}>Terms of Service</Link>.
                    </span>
                  </label>
                </div>

                <button type="submit" className="btn btn-accent btn-lg btn-block" style={{ marginTop: '1.5rem' }}>
                  Submit Application
                </button>
              </form>
            </div>

            {/* Info Sidebar */}
            <div>
              <div className="service-card" style={{ marginBottom: '2rem' }}>
                <h3>Why Apply With Us?</h3>
                <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
                  <li style={{ padding: '0.75rem 0', borderBottom: '1px solid rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>&#10003;</span>
                    30-minute approval
                  </li>
                  <li style={{ padding: '0.75rem 0', borderBottom: '1px solid rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>&#10003;</span>
                    Same-day funding available
                  </li>
                  <li style={{ padding: '0.75rem 0', borderBottom: '1px solid rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>&#10003;</span>
                    No credit check required
                  </li>
                  <li style={{ padding: '0.75rem 0', borderBottom: '1px solid rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>&#10003;</span>
                    Keep driving your car
                  </li>
                  <li style={{ padding: '0.75rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>&#10003;</span>
                    State licensed and regulated
                  </li>
                </ul>
              </div>

              <div className="service-card" style={{ marginBottom: '2rem' }}>
                <h3>What You Will Need</h3>
                <ul style={{ marginTop: '1rem', paddingLeft: '1.5rem' }}>
                  <li style={{ padding: '0.5rem 0' }}>Clear vehicle title in your name</li>
                  <li style={{ padding: '0.5rem 0' }}>Valid government-issued ID</li>
                  <li style={{ padding: '0.5rem 0' }}>Proof of income</li>
                  <li style={{ padding: '0.5rem 0' }}>Proof of residence</li>
                </ul>
              </div>

              <div className="service-card" style={{ background: 'var(--color-primary)', color: 'white' }}>
                <h3 style={{ color: 'white' }}>Prefer to Talk?</h3>
                <p style={{ color: 'rgba(255,255,255,0.9)' }}>Call us directly and apply over the phone:</p>
                <a
                  href="tel:8005551234"
                  style={{ display: 'block', marginTop: '1rem', fontSize: 'var(--text-2xl)', fontFamily: 'var(--font-mono)', color: 'var(--color-accent)', fontWeight: 700 }}
                >
                  (800) 555-1234
                </a>
                <p style={{ marginTop: '0.5rem', fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.7)' }}>
                  Mon-Sat, 9 AM - 6 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container-narrow">
          <div className="disclaimer-box">
            <p>
              <strong>Important Disclosure:</strong> Title loans are a high-cost loan product and should only be used for short-term
              financial needs. Borrowers should carefully consider their ability to repay before applying.
            </p>
            <p>
              <strong>No Obligation:</strong> Submitting this application does not obligate you to accept any loan offer.
              You will have the opportunity to review all terms before signing any agreement.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
