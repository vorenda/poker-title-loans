import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Poker Title Loans privacy policy. Learn how we collect, use, and protect your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumbs items={[
        { label: 'Home', url: '/' },
        { label: 'Privacy Policy', url: '/privacy-policy' }
      ]} />

      <section className="section">
        <div className="container-narrow">
          <h1>Privacy Policy</h1>
          <p className="text-muted" style={{ marginBottom: '2rem' }}>
            Last Updated: December 2, 2025
          </p>

          <div style={{ fontSize: 'var(--text-base)', lineHeight: 1.8 }}>
            <h2>Introduction</h2>
            <p>
              Poker Title Loans ("we", "our", or "us") is committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, disclose, and safeguard your
              information when you visit our website or use our services.
            </p>

            <h2>Information We Collect</h2>
            <p>We collect information that you provide directly to us, including:</p>
            <ul>
              <li><strong>Personal Information:</strong> Name, address, phone number, email address, date of birth, and Social Security number</li>
              <li><strong>Financial Information:</strong> Income details, employment information, and bank account information</li>
              <li><strong>Vehicle Information:</strong> Make, model, year, VIN, mileage, and title documentation</li>
              <li><strong>Identification:</strong> Government-issued ID and proof of residence</li>
            </ul>

            <h2>How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Process and evaluate your loan application</li>
              <li>Verify your identity and prevent fraud</li>
              <li>Communicate with you about your loan and our services</li>
              <li>Comply with legal and regulatory requirements</li>
              <li>Improve our services and customer experience</li>
              <li>Send you promotional communications (with your consent)</li>
            </ul>

            <h2>Information Sharing and Disclosure</h2>
            <p>We may share your information with:</p>
            <ul>
              <li><strong>Service Providers:</strong> Third-party vendors who assist us in providing our services</li>
              <li><strong>Credit Bureaus:</strong> To verify information and report loan status</li>
              <li><strong>Legal Authorities:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
            </ul>
            <p>
              We do not sell your personal information to third parties for their marketing purposes.
            </p>

            <h2>Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your
              personal information against unauthorized access, alteration, disclosure, or
              destruction. However, no method of transmission over the internet or electronic
              storage is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2>Your Rights and Choices</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access and review the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information (subject to legal requirements)</li>
              <li>Opt-out of marketing communications</li>
              <li>Object to certain processing of your information</li>
            </ul>

            <h2>State-Specific Privacy Rights</h2>

            <h3>California Residents (CCPA)</h3>
            <p>
              California residents have additional rights under the California Consumer Privacy Act (CCPA), including:
            </p>
            <ul>
              <li>The right to know what personal information is collected</li>
              <li>The right to know whether personal information is sold or disclosed</li>
              <li>The right to say no to the sale of personal information</li>
              <li>The right to access your personal information</li>
              <li>The right to equal service and price</li>
            </ul>

            <h3>Florida Residents</h3>
            <p>
              Florida residents have rights under the Florida Information Protection Act and may
              request information about our data collection and use practices.
            </p>

            <h2>Cookies and Tracking Technologies</h2>
            <p>
              We use cookies and similar tracking technologies to track activity on our website
              and store certain information. You can instruct your browser to refuse all cookies
              or to indicate when a cookie is being sent.
            </p>

            <h2>YMYL Compliance</h2>
            <p>
              As a financial services provider dealing with "Your Money or Your Life" (YMYL) matters,
              we are committed to maintaining the highest standards of data protection and privacy.
              We comply with all applicable federal and state regulations governing financial services
              and consumer protection.
            </p>

            <h2>Children's Privacy</h2>
            <p>
              Our services are not directed to individuals under the age of 18. We do not knowingly
              collect personal information from children. If you become aware that a child has
              provided us with personal information, please contact us.
            </p>

            <h2>Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any
              changes by posting the new Privacy Policy on this page and updating the "Last Updated"
              date. You are advised to review this Privacy Policy periodically for any changes.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have questions or concerns about this Privacy Policy or our privacy practices,
              please contact us:
            </p>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
              <li><strong>Poker Title Loans</strong></li>
              <li>Phone: <a href="tel:8005551234">(800) 555-1234</a></li>
              <li>Email: <a href="mailto:privacy@pokertitleloans.com">privacy@pokertitleloans.com</a></li>
            </ul>

            <div style={{
              marginTop: '3rem',
              padding: '1.5rem',
              background: 'var(--color-elevated)',
              borderRadius: 'var(--radius-md)',
              borderLeft: '4px solid var(--color-primary)'
            }}>
              <h3 style={{ marginTop: 0 }}>Important Regulatory Notice</h3>
              <p style={{ marginBottom: 0 }}>
                Poker Title Loans is licensed and regulated in the states of Florida and California.
                We comply with all applicable state and federal laws, including the Gramm-Leach-Bliley
                Act (GLBA), Fair Credit Reporting Act (FCRA), and state-specific consumer protection laws.
                Your information is handled in accordance with these regulations to ensure your privacy
                and security.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
