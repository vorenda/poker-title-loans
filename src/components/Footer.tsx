import Link from 'next/link';

interface FooterProps {
  phone?: string;
}

export function Footer({ phone = '(800) 555-1234' }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Poker Title Loans</h4>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>
            Fast, fair, and transparent title loans in Florida and California. Licensed and regulated lender.
          </p>
          <p style={{ color: 'rgba(255,255,255,0.7)' }}>
            <strong>Call Us:</strong><br />
            <a
              href={`tel:${phone.replace(/[^0-9]/g, '')}`}
              style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', fontSize: '1.25rem' }}
            >
              {phone}
            </a>
          </p>
        </div>

        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li><Link href="/services/auto-title-loans">Auto Title Loans</Link></li>
            <li><Link href="/services/truck-title-loans">Truck Title Loans</Link></li>
            <li><Link href="/services/motorcycle-title-loans">Motorcycle Title Loans</Link></li>
            <li><Link href="/services/title-loan-refinancing">Title Loan Refinancing</Link></li>
            <li><Link href="/services">All Services</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Locations</h4>
          <ul>
            <li><Link href="/locations/florida">Florida Locations</Link></li>
            <li><Link href="/locations/california">California Locations</Link></li>
            <li><Link href="/locations">All Locations</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Company</h4>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/apply">Apply Now</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Poker Title Loans. All rights reserved.</p>
        <div className="footer-legal">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-of-service">Terms of Service</Link>
        </div>
      </div>

      {/* YMYL Disclaimer */}
      <div className="container" style={{ paddingTop: '2rem' }}>
        <div className="disclaimer-box">
          <p><strong>Important Disclosure:</strong> Title loans are a high-cost loan product and should only be used for short-term financial needs. Borrowers should carefully consider their ability to repay before applying.</p>
          <p><strong>State Licensing:</strong> Poker Title Loans is licensed to operate in Florida and California. License numbers available upon request. All loans subject to state regulations and lending laws.</p>
          <p><strong>APR Disclosure:</strong> Annual Percentage Rates (APR) vary by state and loan amount. Florida: 18-30% APR depending on loan amount. California: Up to 36% APR plus Federal Funds Rate for loans $2,500-$10,000. See your loan agreement for specific terms.</p>
        </div>
      </div>
    </footer>
  );
}
