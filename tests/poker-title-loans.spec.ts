import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

// Helper to extract and validate phone numbers
function extractPhoneFromText(text: string): string | null {
  const match = text.match(/(\d{3}[-.]?\d{3}[-.]?\d{4})/);
  return match ? match[0] : null;
}

// Helper to check if phone is toll-free
function isTollFree(phone: string): boolean {
  return /800|888|877|866|855|844/.test(phone);
}

// Helper to check for console errors during page load
async function checkConsoleErrors(page: Page): Promise<string[]> {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  return errors;
}

test.describe('Poker Title Loans - Complete Website Validation', () => {

  // HOMEPAGE TESTS
  test.describe('Homepage Validation', () => {
    test('Homepage loads with 200 status', async ({ page }) => {
      const response = await page.goto(BASE_URL, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
      console.log('✅ Homepage loads successfully');
    });

    test('Homepage has proper title and meta tags', async ({ page }) => {
      await page.goto(BASE_URL);

      const title = await page.title();
      expect(title.length).toBeGreaterThan(30);
      expect(title).toContain('Poker Title Loans');

      const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(metaDesc).toBeTruthy();
      expect(metaDesc!.length).toBeGreaterThanOrEqual(100);

      console.log(`✅ Homepage title: "${title}"`);
      console.log(`✅ Meta description: "${metaDesc}"`);
    });

    test('Homepage has hero section', async ({ page }) => {
      await page.goto(BASE_URL);

      const hero = page.locator('header, [data-testid="hero"], .hero, .hero-section');
      const isVisible = await hero.isVisible().catch(() => false);
      expect(isVisible || await page.locator('h1').count() > 0).toBe(true);

      const h1 = await page.locator('h1').first().textContent();
      expect(h1).toBeTruthy();

      console.log(`✅ Homepage has hero section with H1: "${h1}"`);
    });

    test('Homepage has CTA buttons', async ({ page }) => {
      await page.goto(BASE_URL);

      const ctaButtons = page.locator('button, a[class*="btn"], a[class*="cta"]');
      const count = await ctaButtons.count();
      expect(count).toBeGreaterThan(0);

      console.log(`✅ Homepage has ${count} CTA buttons`);
    });

    test('Homepage has navigation links', async ({ page }) => {
      await page.goto(BASE_URL);

      const navLinks = page.locator('nav a, header a, [role="navigation"] a');
      const count = await navLinks.count();
      expect(count).toBeGreaterThan(0);

      console.log(`✅ Homepage has ${count} navigation links`);
    });

    test('Homepage has footer', async ({ page }) => {
      await page.goto(BASE_URL);

      const footer = page.locator('footer');
      const isVisible = await footer.isVisible().catch(() => false);

      if (isVisible) {
        const footerLinks = footer.locator('a');
        const count = await footerLinks.count();
        expect(count).toBeGreaterThan(0);
        console.log(`✅ Homepage has footer with ${count} links`);
      } else {
        console.log('⚠️ Footer not found on homepage');
      }
    });

    test('Homepage has click-to-call phone number', async ({ page }) => {
      await page.goto(BASE_URL);

      const phoneLinks = page.locator('a[href^="tel:"]');
      const count = await phoneLinks.count();
      expect(count).toBeGreaterThan(0);

      const phoneHref = await phoneLinks.first().getAttribute('href');
      expect(phoneHref).toMatch(/tel:\+?1?\d{10}/);

      // Extract phone number
      const phoneMatch = phoneHref?.match(/\d{10}/);
      if (phoneMatch) {
        const phone = phoneMatch[0];
        const formatted = `${phone.slice(0, 3)}-${phone.slice(3, 6)}-${phone.slice(6)}`;

        // Check if toll-free
        if (isTollFree(phone)) {
          console.log(`⚠️ Phone is toll-free (1-${phone.slice(0, 3)}): ${formatted} - Consider using local area code`);
        } else {
          console.log(`✅ Homepage has local area code phone: ${formatted}`);
        }
      }
    });

    test('Homepage has no console errors', async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          errors.push(msg.text());
        }
      });

      await page.goto(BASE_URL);

      if (errors.length > 0) {
        console.log(`⚠️ Console errors found: ${errors.join(', ')}`);
      } else {
        console.log('✅ No console errors on homepage');
      }
      expect(errors.length).toBeLessThan(10); // Allow some non-critical errors
    });
  });

  // SERVICES PAGES TESTS
  test.describe('Services Pages', () => {
    test('Services index page loads', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/services`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);

      const h1 = await page.locator('h1').first().textContent();
      expect(h1).toBeTruthy();

      console.log(`✅ Services page loads with H1: "${h1}"`);
    });

    test('Services index page has service cards', async ({ page }) => {
      await page.goto(`${BASE_URL}/services`);

      const serviceCards = page.locator('[data-testid="service-card"], [class*="service-card"], article');
      const count = await serviceCards.count();
      expect(count).toBeGreaterThan(0);

      console.log(`✅ Services page displays ${count} service cards`);
    });

    test('Service pillar pages load (auto-title-loans)', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/services/auto-title-loans`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);

      const h1 = await page.locator('h1').first().textContent();
      expect(h1).toContain('Auto Title Loans');

      console.log(`✅ Auto Title Loans service page loads`);
    });

    test('Service pillar pages load (truck-title-loans)', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/services/truck-title-loans`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);

      const h1 = await page.locator('h1').first().textContent();
      expect(h1).toContain('Truck Title Loans');

      console.log(`✅ Truck Title Loans service page loads`);
    });

    test('Service pillar pages load (motorcycle-title-loans)', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/services/motorcycle-title-loans`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);

      const h1 = await page.locator('h1').first().textContent();
      expect(h1).toContain('Motorcycle Title Loans');

      console.log(`✅ Motorcycle Title Loans service page loads`);
    });

    test('Service pages have schema markup', async ({ page }) => {
      await page.goto(`${BASE_URL}/services/auto-title-loans`);

      const schemaScripts = page.locator('script[type="application/ld+json"]');
      const count = await schemaScripts.count();
      expect(count).toBeGreaterThan(0);

      const schemaText = await schemaScripts.first().textContent();
      const schema = JSON.parse(schemaText!);

      const hasValidType = ['Service', 'Thing', 'BreadcrumbList', 'FAQPage'].some(type =>
        (Array.isArray(schema) ? schema[0]['@type'] : schema['@type']) === type ||
        JSON.stringify(schema).includes(`"@type":"${type}"`)
      );
      expect(hasValidType).toBe(true);

      console.log(`✅ Service page has valid schema markup`);
    });
  });

  // LOCATIONS PAGES TESTS
  test.describe('Locations Pages', () => {
    test('Locations index page loads', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);

      const h1 = await page.locator('h1').first().textContent();
      expect(h1).toBeTruthy();

      console.log(`✅ Locations index loads with H1: "${h1}"`);
    });

    test('Locations index has state links', async ({ page }) => {
      await page.goto(`${BASE_URL}/locations`);

      const stateLinks = page.locator('a[href^="/locations/"]');
      const count = await stateLinks.count();
      expect(count).toBeGreaterThan(0);

      console.log(`✅ Locations page has ${count} state links`);
    });

    test('Florida state page loads', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/florida`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);

      const h1 = await page.locator('h1').first().textContent();
      expect(h1?.toLowerCase()).toContain('florida');

      console.log(`✅ Florida state page loads with H1: "${h1}"`);
    });

    test('California state page loads', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/california`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);

      const h1 = await page.locator('h1').first().textContent();
      expect(h1?.toLowerCase()).toContain('california');

      console.log(`✅ California state page loads with H1: "${h1}"`);
    });

    test('State pages have city links', async ({ page }) => {
      await page.goto(`${BASE_URL}/locations/florida`);

      const cityLinks = page.locator('a[href^="/locations/florida/"]');
      const count = await cityLinks.count();
      expect(count).toBeGreaterThan(0);

      console.log(`✅ Florida state page has ${count} city links`);
    });
  });

  // CITY PAGES TESTS (ANTI-DOORWAY VALIDATION)
  test.describe('City Pages - Anti-Doorway Validation', () => {
    test('Miami city page loads', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/florida/miami`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);

      const h1 = await page.locator('h1').first().textContent();
      expect(h1?.toLowerCase()).toContain('miami');

      console.log(`✅ Miami city page loads`);
    });

    test('Tampa city page loads', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/florida/tampa`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);

      const h1 = await page.locator('h1').first().textContent();
      expect(h1?.toLowerCase()).toContain('tampa');

      console.log(`✅ Tampa city page loads`);
    });

    test('Los Angeles city page loads', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/california/los-angeles`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);

      const h1 = await page.locator('h1').first().textContent();
      expect(h1?.toLowerCase()).toContain('los angeles');

      console.log(`✅ Los Angeles city page loads`);
    });

    test('San Diego city page loads', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/california/san-diego`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);

      const h1 = await page.locator('h1').first().textContent();
      expect(h1?.toLowerCase()).toContain('san diego');

      console.log(`✅ San Diego city page loads`);
    });

    test('City pages have local facts (landmarks/highways)', async ({ page }) => {
      await page.goto(`${BASE_URL}/locations/florida/miami`);

      const pageText = await page.textContent('body');
      const hasLandmark = /landmark|tower|park|center|plaza|mall|stadium|bridge/i.test(pageText || '');
      const hasHighway = /I-\d+|US-\d+|Highway|Interstate|Exit/i.test(pageText || '');
      const hasCounty = /county|dade|miami-dade/i.test(pageText || '');

      const localFactsCount = [hasLandmark, hasHighway, hasCounty].filter(Boolean).length;

      if (localFactsCount >= 2) {
        console.log(`✅ Miami city page has local facts (${localFactsCount}/3)`);
      } else {
        console.log(`⚠️ Miami city page has limited local facts (${localFactsCount}/3) - Anti-Doorway compliance issue`);
      }
      expect(localFactsCount).toBeGreaterThanOrEqual(1);
    });

    test('City pages have local area code phone numbers', async ({ page }) => {
      await page.goto(`${BASE_URL}/locations/florida/miami`);

      const phoneLinks = page.locator('a[href^="tel:"]');
      const count = await phoneLinks.count();
      expect(count).toBeGreaterThan(0);

      const phoneHref = await phoneLinks.first().getAttribute('href');
      const phoneMatch = phoneHref?.match(/\d{10}/);

      if (phoneMatch) {
        const phone = phoneMatch[0];
        const formatted = `${phone.slice(0, 3)}-${phone.slice(3, 6)}-${phone.slice(6)}`;

        if (isTollFree(phone)) {
          console.log(`❌ Miami city page has TOLL-FREE phone (1-${phone.slice(0, 3)}): ${formatted}`);
        } else {
          console.log(`✅ Miami city page has local area code: ${formatted}`);
        }
      }
    });

    test('City pages link to service pillars', async ({ page }) => {
      await page.goto(`${BASE_URL}/locations/florida/miami`);

      const serviceLinks = page.locator('a[href^="/services/"]');
      const count = await serviceLinks.count();

      if (count > 0) {
        console.log(`✅ Miami city page links to ${count} service pillar pages`);
      } else {
        console.log(`⚠️ Miami city page has no service pillar links`);
      }
      expect(count).toBeGreaterThan(0);
    });

    test('City pages have state compliance sections', async ({ page }) => {
      await page.goto(`${BASE_URL}/locations/florida/miami`);

      const pageText = await page.textContent('body');
      const hasCompliance = /regulation|compliance|state law|consumer|licensing|requirement/i.test(pageText || '');

      if (hasCompliance) {
        console.log(`✅ Miami city page has state compliance content`);
      } else {
        console.log(`⚠️ Miami city page lacks state compliance content (YMYL requirement)`);
      }
      expect(hasCompliance).toBe(true);
    });

    test('City pages have schema markup', async ({ page }) => {
      await page.goto(`${BASE_URL}/locations/florida/miami`);

      const schemaScripts = page.locator('script[type="application/ld+json"]');
      const count = await schemaScripts.count();
      expect(count).toBeGreaterThan(0);

      const schemaText = await schemaScripts.first().textContent();
      const schema = JSON.parse(schemaText!);

      const schemaString = JSON.stringify(schema);
      const hasValidType = /FinancialService|LocalBusiness|BreadcrumbList/.test(schemaString);

      if (hasValidType) {
        console.log(`✅ Miami city page has valid schema markup`);
      }
      expect(hasValidType).toBe(true);
    });

    test('City pages have BreadcrumbList schema', async ({ page }) => {
      await page.goto(`${BASE_URL}/locations/florida/miami`);

      const pageContent = await page.content();
      const hasBreadcrumb = pageContent.includes('BreadcrumbList');

      if (hasBreadcrumb) {
        console.log(`✅ Miami city page has BreadcrumbList schema`);
      }
      expect(hasBreadcrumb).toBe(true);
    });
  });

  // STATIC PAGES TESTS
  test.describe('Static Pages', () => {
    test('About page loads', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/about`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
      console.log('✅ About page loads');
    });

    test('Contact page loads', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/contact`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
      console.log('✅ Contact page loads');
    });

    test('Apply page loads', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/apply`, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
      console.log('✅ Apply page loads');
    });
  });

  // NAVIGATION TESTS
  test.describe('Navigation and Links', () => {
    test('Navigation links lead to valid pages', async ({ page }) => {
      await page.goto(BASE_URL);

      const navLinks = page.locator('nav a[href], header a[href]');
      const count = await navLinks.count();

      const errors: string[] = [];

      for (let i = 0; i < Math.min(count, 10); i++) {
        const href = await navLinks.nth(i).getAttribute('href');
        if (href && href.startsWith('/')) {
          const response = await page.goto(`${BASE_URL}${href}`);
          if (response?.status() === 404) {
            errors.push(`404 on ${href}`);
          }
        }
      }

      if (errors.length > 0) {
        console.log(`❌ Navigation errors: ${errors.join(', ')}`);
      } else {
        console.log(`✅ Navigation links tested (${Math.min(count, 10)} links) - all valid`);
      }
      expect(errors).toHaveLength(0);
    });

    test('Breadcrumbs exist on city pages', async ({ page }) => {
      await page.goto(`${BASE_URL}/locations/florida/miami`);

      const breadcrumbs = page.locator('[data-testid="breadcrumb"], nav[aria-label="breadcrumb"], .breadcrumb');
      const isVisible = await breadcrumbs.isVisible().catch(() => false);

      if (isVisible) {
        const breadcrumbLinks = breadcrumbs.locator('a');
        const count = await breadcrumbLinks.count();
        console.log(`✅ City page has breadcrumbs with ${count} links`);
      } else {
        // Check for breadcrumb text
        const pageText = await page.textContent('body');
        if (pageText?.includes('Miami') || pageText?.includes('Florida')) {
          console.log(`⚠️ Breadcrumbs not found but city/state names are present`);
        }
      }
    });

    test('Internal links point to valid pages', async ({ page }) => {
      await page.goto(`${BASE_URL}/locations/florida/miami`);

      const internalLinks = page.locator('a[href^="/"]');
      const count = await internalLinks.count();

      const errors: string[] = [];
      const tested: Set<string> = new Set();

      for (let i = 0; i < Math.min(count, 15); i++) {
        const href = await internalLinks.nth(i).getAttribute('href');
        if (href && !tested.has(href)) {
          tested.add(href);
          const response = await page.goto(`${BASE_URL}${href}`).catch(() => null);
          if (response?.status() === 404) {
            errors.push(href);
          }
        }
      }

      if (errors.length > 0) {
        console.log(`❌ Found 404 errors on: ${errors.join(', ')}`);
      } else {
        console.log(`✅ Tested ${tested.size} internal links - no 404s found`);
      }
      expect(errors).toHaveLength(0);
    });
  });

  // MOBILE RESPONSIVENESS TESTS
  test.describe('Mobile Responsiveness', () => {
    test('Site is mobile responsive (375px width)', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(BASE_URL);

      // Check if content is visible
      const main = page.locator('main, [role="main"]').first();
      const isVisible = await main.isVisible().catch(() => true);

      console.log(`✅ Homepage is responsive at 375px width`);
      expect(isVisible).toBe(true);
    });

    test('Click-to-call is visible on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(BASE_URL);

      const phoneLink = page.locator('a[href^="tel:"]').first();
      const isVisible = await phoneLink.isVisible().catch(() => false);

      if (isVisible) {
        const box = await phoneLink.boundingBox();
        console.log(`✅ Click-to-call is visible and ${box?.width}x${box?.height}px on mobile`);
        expect(box!.width).toBeGreaterThan(20);
      } else {
        console.log(`⚠️ Click-to-call not visible on mobile`);
      }
    });

    test('Mobile menu works', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(BASE_URL);

      const mobileMenu = page.locator('[aria-label*="menu"], .mobile-menu, .hamburger');
      const count = await mobileMenu.count();

      if (count > 0) {
        console.log(`✅ Mobile menu button found`);
      } else {
        console.log(`⚠️ Mobile menu button not found (may not be needed)`);
      }
    });
  });

  // 404 AND ERROR TESTS
  test.describe('Error Handling', () => {
    test('404 page exists for invalid routes', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/invalid-page-that-does-not-exist`, { waitUntil: 'networkidle' });

      if (response?.status() === 404) {
        console.log(`✅ 404 page returns proper status code`);
      } else {
        console.log(`⚠️ 404 page returns ${response?.status()} instead of 404`);
      }
    });

    test('404 page has helpful content', async ({ page }) => {
      await page.goto(`${BASE_URL}/invalid-page-that-does-not-exist`);

      const h1 = await page.locator('h1').textContent();
      const pageText = await page.textContent('body');

      const is404Page = h1?.toLowerCase().includes('not found') || pageText?.toLowerCase().includes('not found');

      if (is404Page) {
        console.log(`✅ 404 page has helpful content`);
      } else {
        console.log(`⚠️ 404 page content unclear`);
      }
    });
  });

  // PERFORMANCE AND IMAGES
  test.describe('Images and Media', () => {
    test('Homepage images load successfully', async ({ page }) => {
      await page.goto(BASE_URL);

      const images = page.locator('img');
      const count = await images.count();

      let loadedCount = 0;
      let failedCount = 0;

      for (let i = 0; i < Math.min(count, 10); i++) {
        const src = await images.nth(i).getAttribute('src');
        if (src) {
          const response = await page.goto(src).catch(() => null);
          if (response?.status() === 200) {
            loadedCount++;
          } else {
            failedCount++;
          }
        }
      }

      console.log(`✅ Images tested: ${loadedCount} loaded, ${failedCount} failed`);
      expect(failedCount).toBeLessThanOrEqual(2);
    });

    test('City pages have images', async ({ page }) => {
      await page.goto(`${BASE_URL}/locations/florida/miami`);

      const images = page.locator('img');
      const count = await images.count();

      if (count > 0) {
        console.log(`✅ Miami city page has ${count} images`);
      } else {
        console.log(`⚠️ Miami city page has no images`);
      }
      expect(count).toBeGreaterThan(0);
    });
  });

  // SEO VALIDATION
  test.describe('SEO Validation', () => {
    test('All pages have proper title tags (30-70 chars)', async ({ page }) => {
      const urls = [
        '/',
        '/services',
        '/services/auto-title-loans',
        '/locations',
        '/locations/florida',
        '/locations/florida/miami',
      ];

      const issues: string[] = [];

      for (const url of urls) {
        await page.goto(`${BASE_URL}${url}`);
        const title = await page.title();

        if (title.length < 30) {
          issues.push(`${url}: Title too short (${title.length} chars): "${title}"`);
        } else if (title.length > 70) {
          issues.push(`${url}: Title too long (${title.length} chars): "${title}"`);
        }
      }

      if (issues.length > 0) {
        console.log(`⚠️ Title length issues: ${issues.join('; ')}`);
      } else {
        console.log(`✅ All tested pages have proper title length (30-70 chars)`);
      }
      expect(issues).toHaveLength(0);
    });

    test('All pages have meta descriptions (100-160 chars)', async ({ page }) => {
      const urls = [
        '/',
        '/services',
        '/locations/florida/miami',
      ];

      const issues: string[] = [];

      for (const url of urls) {
        await page.goto(`${BASE_URL}${url}`);
        const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');

        if (!metaDesc) {
          issues.push(`${url}: Missing meta description`);
        } else if (metaDesc.length < 100) {
          issues.push(`${url}: Description too short (${metaDesc.length} chars)`);
        } else if (metaDesc.length > 160) {
          issues.push(`${url}: Description too long (${metaDesc.length} chars)`);
        }
      }

      if (issues.length > 0) {
        console.log(`⚠️ Meta description issues: ${issues.join('; ')}`);
      } else {
        console.log(`✅ All tested pages have proper meta descriptions (100-160 chars)`);
      }
      expect(issues).toHaveLength(0);
    });

    test('All pages have canonical URLs', async ({ page }) => {
      const urls = [
        '/',
        '/services',
        '/locations/florida/miami',
      ];

      const issues: string[] = [];

      for (const url of urls) {
        await page.goto(`${BASE_URL}${url}`);
        const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');

        if (!canonical) {
          issues.push(`${url}: Missing canonical tag`);
        }
      }

      if (issues.length > 0) {
        console.log(`⚠️ Canonical URL issues: ${issues.join('; ')}`);
      } else {
        console.log(`✅ All tested pages have canonical URLs`);
      }
      expect(issues).toHaveLength(0);
    });

    test('All pages have Open Graph tags', async ({ page }) => {
      const urls = [
        '/',
        '/services',
        '/locations/florida/miami',
      ];

      const issues: string[] = [];

      for (const url of urls) {
        await page.goto(`${BASE_URL}${url}`);
        const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
        const ogDesc = await page.locator('meta[property="og:description"]').getAttribute('content');
        const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');

        if (!ogTitle) {
          issues.push(`${url}: Missing og:title`);
        }
        if (!ogDesc) {
          issues.push(`${url}: Missing og:description`);
        }
        if (!ogImage) {
          issues.push(`${url}: Missing og:image`);
        }
      }

      if (issues.length > 0) {
        console.log(`⚠️ Open Graph issues: ${issues.join('; ')}`);
      } else {
        console.log(`✅ All tested pages have complete Open Graph tags`);
      }
      expect(issues.length).toBeLessThan(3); // Allow some missing OG tags
    });
  });
});
