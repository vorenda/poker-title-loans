const fs = require('fs');
const path = require('path');

const CITY_PAGES_DIR = '/Users/valerazatler/Developer/nextjs8/city-pages';

// Function to shorten SEO title (max 60 chars)
function shortenTitle(city, stateCode) {
  // Format: "Title Loans in Miami, FL | Poker Title Loans"
  const title = `Title Loans in ${city}, ${stateCode} | Poker Title Loans`;
  if (title.length <= 60) return title;

  // If still too long, abbreviate further
  // Format: "Title Loans ${city}, ${stateCode} | Poker"
  return `Title Loans ${city}, ${stateCode} | Poker`;
}

// Function to shorten meta description (max 155 chars)
function shortenDescription(city, stateCode, areaCode, landmark) {
  // Try full version first
  let desc = `Get title loans in ${city}, ${stateCode}. Same-day cash, keep your car. `;

  if (landmark) {
    desc += `Near ${landmark}. `;
  }

  desc += `Call (${areaCode}) 555-0101 today!`;

  if (desc.length <= 155) return desc;

  // Simplified version if too long
  return `Title loans in ${city}, ${stateCode}. Same-day cash, keep driving. Call (${areaCode}) 555-0101 for fast approval!`;
}

// Process all city page JSON files
function fixCityMetadata() {
  const files = fs.readdirSync(CITY_PAGES_DIR).filter(f => f.endsWith('.json'));

  let updated = 0;
  let errors = 0;

  for (const file of files) {
    try {
      const filePath = path.join(CITY_PAGES_DIR, file);
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

      if (!data.seo) {
        console.warn(`Warning: ${file} has no seo field, skipping`);
        continue;
      }

      const city = data.city;
      const stateCode = data.stateCode;
      const areaCode = data.areaCode;
      const landmark = data.localProof?.landmarks?.[0];

      // Update title
      const oldTitle = data.seo.title;
      const newTitle = shortenTitle(city, stateCode);

      // Update description
      const oldDesc = data.seo.metaDescription;
      const newDesc = shortenDescription(city, stateCode, areaCode, landmark);

      if (oldTitle !== newTitle || oldDesc !== newDesc) {
        data.seo.title = newTitle;
        data.seo.metaDescription = newDesc;

        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

        console.log(`✓ Updated ${file}`);
        console.log(`  Title: ${oldTitle.length} chars → ${newTitle.length} chars`);
        console.log(`  Desc:  ${oldDesc.length} chars → ${newDesc.length} chars`);
        updated++;
      }
    } catch (error) {
      console.error(`✗ Error processing ${file}:`, error.message);
      errors++;
    }
  }

  console.log(`\n=== Summary ===`);
  console.log(`Total files: ${files.length}`);
  console.log(`Updated: ${updated}`);
  console.log(`Errors: ${errors}`);
  console.log(`Skipped: ${files.length - updated - errors}`);
}

// Run the fix
fixCityMetadata();
