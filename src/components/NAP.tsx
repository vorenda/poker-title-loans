import Link from 'next/link';

interface NAPProps {
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  hours?: Record<string, string>;
}

export function NAP({ name, street, city, state, zip, phone, hours }: NAPProps) {
  return (
    <div className="nap-section">
      <h3>Contact Our {city} Location</h3>

      <div className="nap-grid">
        <div className="nap-item">
          <div className="nap-label">Business Name</div>
          <div className="nap-value">{name}</div>
        </div>

        <div className="nap-item">
          <div className="nap-label">Address</div>
          <div className="nap-value">
            {street}<br />
            {city}, {state} {zip}
          </div>
        </div>

        <div className="nap-item">
          <div className="nap-label">Phone Number</div>
          <div className="nap-value phone">
            <a href={`tel:${phone.replace(/[^0-9]/g, '')}`}>
              {phone}
            </a>
          </div>
        </div>

        {hours && (
          <div className="nap-item">
            <div className="nap-label">Business Hours</div>
            <div className="nap-value" style={{ fontSize: 'var(--text-base)' }}>
              Mon-Fri: {hours.monday || '9:00 AM - 6:00 PM'}<br />
              Sat: {hours.saturday || '10:00 AM - 3:00 PM'}<br />
              Sun: {hours.sunday || 'Closed'}
            </div>
          </div>
        )}
      </div>

      <div style={{ marginTop: '2rem', textAlign: 'center', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href="/apply" className="btn btn-primary btn-lg">Apply Now</Link>
        <a
          href={`tel:${phone.replace(/[^0-9]/g, '')}`}
          className="btn btn-accent btn-lg"
        >
          Call {phone}
        </a>
      </div>
    </div>
  );
}
