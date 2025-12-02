'use client';

import Link from 'next/link';
import { useState } from 'react';

interface HeaderProps {
  phone?: string;
}

export function Header({ phone = '(800) 555-1234' }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-content">
        <Link href="/" className="logo">
          <div className="logo-icon">PT</div>
          <span>Poker Title Loans</span>
        </Link>

        <nav className="nav-main">
          <Link href="/services">Services</Link>
          <Link href="/locations">Locations</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <div className="header-cta">
          <a href={`tel:${phone.replace(/[^0-9]/g, '')}`} className="phone-number">
            <span className="phone-icon">&#128222;</span>
            <span>{phone}</span>
          </a>
          <Link href="/apply" className="btn btn-accent">Apply Now</Link>
        </div>

        <button
          className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div style={{
          background: 'var(--color-surface)',
          padding: 'var(--space-lg)',
          borderTop: '1px solid rgba(0,0,0,0.1)'
        }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <Link href="/services" onClick={() => setMobileMenuOpen(false)}>Services</Link>
            <Link href="/locations" onClick={() => setMobileMenuOpen(false)}>Locations</Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            <a
              href={`tel:${phone.replace(/[^0-9]/g, '')}`}
              className="btn btn-primary btn-block"
              style={{ marginTop: 'var(--space-md)' }}
            >
              Call {phone}
            </a>
            <Link
              href="/apply"
              className="btn btn-accent btn-block"
              onClick={() => setMobileMenuOpen(false)}
            >
              Apply Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
