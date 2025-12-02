import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { ServiceCard } from '@/components/ServiceCard';
import { TestimonialCard } from '@/components/TestimonialCard';
import { FAQ } from '@/components/FAQ';
import { getAllServices, getAllStates, getCityPagesByState } from '@/lib/data';

export default function HomePage() {
  const services = getAllServices().slice(0, 4);
  const states = getAllStates();
  const floridaCities = getCityPagesByState('florida').slice(0, 4);
  const californiaCities = getCityPagesByState('california').slice(0, 4);

  const testimonials = [
    {
      name: 'Sarah M.',
      location: 'Miami, FL',
      rating: 5,
      text: 'I needed cash fast for an emergency and Poker Title Loans came through. The whole process took less than an hour and I got to keep driving my car. Highly recommend!'
    },
    {
      name: 'James T.',
      location: 'Los Angeles, CA',
      rating: 5,
      text: 'Great customer service and fair rates. They explained everything clearly and made the process easy to understand. No hidden fees or surprises.'
    },
    {
      name: 'Maria G.',
      location: 'Orlando, FL',
      rating: 5,
      text: 'I was worried about my bad credit but it was not an issue at all. Got approved quickly and the terms were very reasonable. Thank you Poker Title Loans!'
    }
  ];

  const faqs = [
    {
      question: 'What is a title loan?',
      answer: 'A title loan is a secured loan where you use your vehicle\'s title as collateral. You keep driving your car while we hold the title until the loan is paid off. It\'s a fast way to get cash when you need it.'
    },
    {
      question: 'How much can I borrow?',
      answer: 'Loan amounts vary based on your vehicle\'s value, typically ranging from $2,500 to $50,000. We\'ll assess your car and provide you with the maximum amount you qualify for.'
    },
    {
      question: 'Can I still drive my car?',
      answer: 'Yes! You keep full use of your vehicle during the loan period. We only hold the title as collateral - you keep the keys and continue driving.'
    },
    {
      question: 'What if I have bad credit?',
      answer: 'No problem! We don\'t run traditional credit checks. Your vehicle\'s value is what matters most. Bad credit or no credit won\'t prevent you from getting approved.'
    },
    {
      question: 'How long does approval take?',
      answer: 'Most applications are approved within 30 minutes. Once approved, you can receive your cash the same day - either by direct deposit or pickup at our location.'
    },
    {
      question: 'What do I need to apply?',
      answer: 'You\'ll need: (1) Your vehicle and clear title, (2) Valid government-issued ID, (3) Proof of income, and (4) Proof of residence. That\'s it!'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <Hero
        title="Get Cash Fast Using Your Car Title"
        subtitle="Keep driving your car while getting the money you need. Licensed in Florida & California. Quick approval. No credit check required."
        ctaText="Get Cash Today"
        ctaUrl="/apply"
        secondaryCtaText="Call (800) 555-1234"
        secondaryCtaUrl="tel:8005551234"
        showTrustBadges={true}
      />

      {/* How It Works Section */}
      <section className="section" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2>Get Your Cash in 3 Easy Steps</h2>
            <p>Our simple process gets you the money you need quickly and easily</p>
          </div>

          <div className="steps-container">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Apply Online or Call</h3>
              <p>Fill out our simple application online or give us a call. Takes less than 5 minutes. No credit check required.</p>
            </div>

            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Get Approved</h3>
              <p>We review your application and car title. Most approvals happen within 30 minutes. Keep driving your car!</p>
            </div>

            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Receive Your Cash</h3>
              <p>Pick up your cash at our location or get it deposited directly. Same-day funding available.</p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/apply" className="btn btn-primary btn-lg">Start Your Application</Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Our Title Loan Services</h2>
            <p>Flexible loan options to meet your financial needs</p>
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

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link href="/services" className="btn btn-outline">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Poker Title Loans?</h2>
            <p>We are committed to providing fast, fair, and transparent lending</p>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">&#9889;</div>
              <h3>Fast Approval</h3>
              <p>Most applications approved within 30 minutes. Get your cash the same day you apply.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">&#128663;</div>
              <h3>Keep Your Car</h3>
              <p>Drive your vehicle while you repay your loan. We hold the title, you keep the keys.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">&#10060;</div>
              <h3>No Credit Check</h3>
              <p>Bad credit or no credit? No problem. Your car&apos;s value is what matters most.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">&#128176;</div>
              <h3>Competitive Rates</h3>
              <p>We offer some of the best rates in Florida and California. Transparent pricing with no hidden fees.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">&#128203;</div>
              <h3>State Licensed</h3>
              <p>Fully licensed and regulated in Florida and California. Your protection is our priority.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">&#129309;</div>
              <h3>Flexible Terms</h3>
              <p>Choose repayment terms that work for your budget. Early payoff with no penalties.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container">
          <div className="section-header">
            <h2>We Serve Florida & California</h2>
            <p>Find a Poker Title Loans location near you</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
            <div className="service-card">
              <h3>&#127796; Florida Locations</h3>
              <p>Serving major cities across the Sunshine State:</p>
              <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
                {floridaCities.map((city) => (
                  <li key={city.slug} style={{ padding: '0.5rem 0' }}>
                    &#128205; <Link href={`/locations/florida/${city.slug}`} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                      {city.city}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/locations/florida" className="btn btn-outline" style={{ marginTop: '1rem', width: '100%' }}>
                View All FL Locations
              </Link>
            </div>

            <div className="service-card">
              <h3>&#9728; California Locations</h3>
              <p>Serving major cities across the Golden State:</p>
              <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
                {californiaCities.map((city) => (
                  <li key={city.slug} style={{ padding: '0.5rem 0' }}>
                    &#128205; <Link href={`/locations/california/${city.slug}`} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                      {city.city}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/locations/california" className="btn btn-outline" style={{ marginTop: '1rem', width: '100%' }}>
                View All CA Locations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>What Our Customers Say</h2>
            <p>Real reviews from real customers across Florida and California</p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                name={testimonial.name}
                location={testimonial.location}
                rating={testimonial.rating}
                text={testimonial.text}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section" style={{ background: 'var(--color-elevated)' }}>
        <div className="container-narrow">
          <FAQ
            items={faqs}
            title="Frequently Asked Questions"
            subtitle="Get answers to common questions about title loans"
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container-narrow">
          <div className="cta-section">
            <h2>Ready to Get Your Cash?</h2>
            <p>Apply now and get approved in minutes. Keep driving your car while getting the money you need.</p>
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
