import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return (
    <div style={{
      minHeight: '60vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-lg)',
      textAlign: 'center'
    }}>
      <div style={{ maxWidth: '500px' }}>
        <h1 style={{ fontSize: 'var(--text-5xl)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-md)' }}>
          404
        </h1>
        <h2 style={{ marginBottom: 'var(--space-md)' }}>Page Not Found</h2>
        <p style={{ marginBottom: 'var(--space-xl)', color: 'var(--color-text-secondary)' }}>
          Sorry, the page you are looking for does not exist or has been moved.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', alignItems: 'center' }}>
          <Link href="/" className="btn btn-primary btn-lg">
            Go to Homepage
          </Link>
          <Link href="/locations" className="btn btn-outline">
            Find Locations
          </Link>
        </div>

        <div style={{ marginTop: 'var(--space-xl)' }}>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
            Looking for something specific?
          </p>
          <ul style={{ listStyle: 'none', padding: 0, marginTop: 'var(--space-sm)', display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <li><Link href="/services" style={{ color: 'var(--color-primary)' }}>Our Services</Link></li>
            <li><Link href="/contact" style={{ color: 'var(--color-primary)' }}>Contact Us</Link></li>
            <li><Link href="/apply" style={{ color: 'var(--color-primary)' }}>Apply Now</Link></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
