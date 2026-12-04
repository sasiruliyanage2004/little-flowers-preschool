import assert from 'node:assert';
import { enquirySchema, contactSchema, sanitizeInput } from '../src/lib/validations.ts';
import {
  seasonalTheme,
  isChristmasActive,
  isFeatureEnabled,
  getSriLankaChristmasCountdown,
} from '../src/config/seasonalTheme.ts';
import { christmasContent, christmasShowcaseItems } from '../src/data/christmasContent.ts';

console.log('Testing XSS sanitization...');
assert.strictEqual(sanitizeInput('Hello <script>alert(1)</script> World'), 'Hello  World');
assert.strictEqual(sanitizeInput('<b>Bold</b> name'), 'Bold name');
console.log('✓ XSS sanitization passed');

console.log('Testing enquirySchema with valid input...');
const validEnquiry = {
  parentName: 'Kasun Perera',
  contactNumber: '071 960 6126',
  email: 'kasun@example.com',
  childName: 'Senuri Perera',
  childAge: '3 years',
  desiredYear: '2026',
  preferredContact: 'phone',
  message: 'Looking for morning session.',
};
const enquiryResult = enquirySchema.safeParse(validEnquiry);
assert.strictEqual(enquiryResult.success, true);
console.log('✓ enquirySchema valid test passed');

console.log('Testing enquirySchema with invalid phone...');
const invalidEnquiry = {
  ...validEnquiry,
  contactNumber: '123',
};
const invalidResult = enquirySchema.safeParse(invalidEnquiry);
assert.strictEqual(invalidResult.success, false);
console.log('✓ enquirySchema rejection test passed');

console.log('Testing contactSchema with valid input...');
const validContact = {
  name: 'Nimal Silva',
  phone: '+94719606126',
  subject: 'General Question',
  message: 'What are the required documents for admission?',
};
const contactResult = contactSchema.safeParse(validContact);
assert.strictEqual(contactResult.success, true);
console.log('✓ contactSchema valid test passed');

console.log('Testing Geo-IP language resolution rules...');
function resolveLanguageFromCountry(country, acceptLanguage) {
  if (country && country.toUpperCase() === 'LK') return 'si';
  if (country && country.toUpperCase() !== 'LK') return 'en';
  if (acceptLanguage && acceptLanguage.toLowerCase().includes('si')) return 'si';
  return 'en';
}

assert.strictEqual(resolveLanguageFromCountry('LK'), 'si');
assert.strictEqual(resolveLanguageFromCountry('lk'), 'si');
assert.strictEqual(resolveLanguageFromCountry('US'), 'en');
assert.strictEqual(resolveLanguageFromCountry('GB'), 'en');
assert.strictEqual(resolveLanguageFromCountry('AU'), 'en');
assert.strictEqual(resolveLanguageFromCountry('', 'si-LK,si;q=0.9'), 'si');
assert.strictEqual(resolveLanguageFromCountry('', 'en-US,en;q=0.9'), 'en');
console.log('✓ Geo-IP language resolution rules passed');

console.log('Testing Seasonal Christmas 2026 configuration & Sri Lanka countdown...');
assert.strictEqual(seasonalTheme.christmas.campaignYear, 2026);
assert.strictEqual(isChristmasActive(), true);
assert.strictEqual(isFeatureEnabled('snowfall'), true);
assert.strictEqual(isFeatureEnabled('admissionsHarmony'), true);

// 2026-12-20 12:00 SLST -> 4 days, 12 hours until 2026-12-25 00:00 SLST
const preXmas = getSriLankaChristmasCountdown(new Date('2026-12-20T12:00:00+05:30').getTime());
assert.deepStrictEqual(preXmas, {
  status: 'countdown',
  days: 4,
  hours: 12,
  minutes: 0,
  seconds: 0,
});

// 2026-12-24 18:00:00Z is 2026-12-24 23:30:00+05:30 SLST (30 mins before Dec 25)
const thirtyMinsBeforeSL = getSriLankaChristmasCountdown(new Date('2026-12-24T18:00:00Z').getTime());
assert.deepStrictEqual(thirtyMinsBeforeSL, {
  status: 'countdown',
  days: 0,
  hours: 0,
  minutes: 30,
  seconds: 0,
});

// Exact Christmas Day SLST
const onChristmasDay = getSriLankaChristmasCountdown(new Date('2026-12-25T10:00:00+05:30').getTime());
assert.deepStrictEqual(onChristmasDay, {
  status: 'christmas-day',
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
});

// After Christmas Day SLST
const postChristmas = getSriLankaChristmasCountdown(new Date('2026-12-26T00:00:00+05:30').getTime());
assert.deepStrictEqual(postChristmas, {
  status: 'post-christmas',
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
});
console.log('✓ Christmas Sri Lanka timezone countdown & cutoff passed');

console.log('Testing Bilingual Christmas content & showcase data...');
assert.strictEqual(christmasContent.en.hero.fullHeadline, 'Christmas Magic at Little Flowers!');
assert.strictEqual(christmasContent.en.section.headline, 'Christmas at Little Flowers');
assert.strictEqual(christmasContent.si.section.headline, 'ලිට්ල් ෆ්ලවර්ස් නත්තල් සතුට');
assert.strictEqual(christmasContent.en.footer.greeting, 'Merry Christmas from Little Flowers Preschool!');
assert.strictEqual(
  christmasContent.si.footer.greeting,
  'ලිට්ල් ෆ්ලවර්ස් පවුලේ සියලු දෙනාගෙන් සුබ නත්තලක් වේවා!'
);
assert.ok(christmasShowcaseItems.length >= 4);
for (const item of christmasShowcaseItems) {
  assert.ok(item.title.en.length > 0 && item.title.si.length > 0);
  assert.ok(item.description.en.length > 0 && item.description.si.length > 0);
  if (item.mediaType === 'photo') {
    assert.ok(item.imageSrc && item.imageSrc.startsWith('/images/'));
  } else {
    assert.ok(item.illustrationType);
  }
}
console.log('✓ Bilingual Christmas content & honest media rules passed');

console.log('All automated validation tests passed successfully!');
