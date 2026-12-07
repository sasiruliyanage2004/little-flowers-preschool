import assert from 'node:assert';
import { enquirySchema, contactSchema, sanitizeInput } from '../src/lib/validations.ts';
import {
  DEFAULT_BRAND_CAMPAIGN,
  seasonalCampaigns,
  validateSeasonalCampaigns,
  getColomboDateString,
  resolveActiveCampaign,
  resolveAppearanceMode,
  parseSavedThemePreference,
  shouldRenderSeasonalMotion,
} from '../src/config/seasonalCampaigns.ts';
import { getSriLankaChristmasCountdown } from '../src/config/seasonalTheme.ts';
import { christmasContent, christmasShowcaseItems } from '../src/data/christmasContent.ts';
import { newYear2027Content, newYearShowcaseItems } from '../src/data/seasonalContent.ts';

console.log('1. Validating Security & Form Schemas...');
assert.strictEqual(sanitizeInput('Hello <script>alert(1)</script> World'), 'Hello  World');
assert.strictEqual(sanitizeInput('<b>Bold</b> name'), 'Bold name');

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
assert.strictEqual(enquirySchema.safeParse(validEnquiry).success, true);
assert.strictEqual(enquirySchema.safeParse({ ...validEnquiry, contactNumber: '123' }).success, false);
assert.strictEqual(
  contactSchema.safeParse({
    name: 'Nimal Silva',
    phone: '+94719606126',
    subject: 'General Question',
    message: 'What are the required documents for admission?',
  }).success,
  true
);
console.log('✓ Security & Form validation passed');

console.log('2. Validating Seasonal Configuration Schema & Priority Rules...');
const validation = validateSeasonalCampaigns(seasonalCampaigns);
assert.strictEqual(validation.valid, true, `Validation errors: ${validation.errors.join(', ')}`);

// Verify unconfigured future campaigns remain disabled by default
for (const futureId of ['february-love', 'april-avurudu', 'may-vesak', 'october-childrens-day']) {
  const futureCamp = seasonalCampaigns.find((c) => c.id === futureId);
  assert.ok(futureCamp);
  assert.strictEqual(futureCamp.enabled, false, `Future campaign ${futureId} must not auto-activate`);
}
console.log('✓ Seasonal configuration validation passed');

console.log('3. Running Required Fixed-Date Campaign Engine Tests (TEST 1 - TEST 7)...');
// TEST 1: November 30, 2026 -> Permanent Little Flowers theme
assert.strictEqual(resolveActiveCampaign('2026-11-30').id, 'default');
assert.strictEqual(resolveActiveCampaign('2026-11-30T23:59:59+05:30').id, 'default');

// TEST 2: December 1, 2026 -> Christmas activates (including exact UTC -> Asia/Colombo midnight rollover)
assert.strictEqual(resolveActiveCampaign('2026-12-01').id, 'christmas-2026');
assert.strictEqual(getColomboDateString('2026-11-30T18:30:00Z'), '2026-12-01');
assert.strictEqual(resolveActiveCampaign('2026-11-30T18:30:00Z').id, 'christmas-2026');

// TEST 3: December 25, 2026 -> Christmas remains active & countdown switches cleanly
assert.strictEqual(resolveActiveCampaign('2026-12-25').id, 'christmas-2026');
assert.deepStrictEqual(
  getSriLankaChristmasCountdown(new Date('2026-12-25T10:00:00+05:30').getTime()),
  { status: 'christmas-day', days: 0, hours: 0, minutes: 0, seconds: 0 }
);

// TEST 4: December 31, 2026 -> Christmas remains active through final date
assert.strictEqual(resolveActiveCampaign('2026-12-31').id, 'christmas-2026');
assert.strictEqual(resolveActiveCampaign('2026-12-31T23:59:59+05:30').id, 'christmas-2026');

// TEST 5: January 1, 2027 -> Christmas disappears & January New Year activates
const jan1 = resolveActiveCampaign('2027-01-01');
assert.strictEqual(jan1.id, 'new-year-2027');
assert.strictEqual(jan1.snowfall.enabled, false);
assert.strictEqual(jan1.particleKind, 'petals');
assert.strictEqual(jan1.animations.countdownEnabled, false);
// Check SLST midnight exact transition (2026-12-31T18:30:00Z == 2027-01-01 00:00+05:30)
assert.strictEqual(resolveActiveCampaign('2026-12-31T18:30:00Z').id, 'new-year-2027');

// TEST 6: January 31, 2027 -> January remains active
assert.strictEqual(resolveActiveCampaign('2027-01-31').id, 'new-year-2027');
assert.strictEqual(resolveActiveCampaign('2027-01-31T23:59:59+05:30').id, 'new-year-2027');

// TEST 7: February 1, 2027 -> January disappears & permanent Little Flowers branding returns
const feb1 = resolveActiveCampaign('2027-02-01');
assert.strictEqual(feb1.id, 'default');
assert.strictEqual(feb1.particleKind, 'none');
assert.strictEqual(feb1.heroContent.fullHeadline.en, DEFAULT_BRAND_CAMPAIGN.heroContent.fullHeadline.en);
// Check SLST midnight rollover into Feb 1
assert.strictEqual(resolveActiveCampaign('2027-01-31T18:30:00Z').id, 'default');
console.log('✓ TEST 1 to TEST 7 fixed-date boundaries passed');

console.log('4. Running Appearance Persistence, System Mode, Mobile & Reduced-Motion Tests (TEST 8 - TEST 12)...');
// TEST 8: User selects Dark Mode across campaign transitions
for (const date of ['2026-11-30', '2026-12-15', '2027-01-15', '2027-02-01']) {
  const campaign = resolveActiveCampaign(date);
  const resolved = resolveAppearanceMode('dark', false);
  assert.strictEqual(resolved, 'dark', `Expected dark mode to persist on ${date} (${campaign.id})`);
  assert.ok(campaign.palettes[resolved].background.startsWith('#10') || campaign.palettes[resolved].background.startsWith('#1'));
}

// TEST 9: User selects System mode -> follows device preference
assert.strictEqual(resolveAppearanceMode('system', true), 'dark');
assert.strictEqual(resolveAppearanceMode('system', false), 'light');

// TEST 10: Saved preference persistence, default Dark fallback, & safety against seasonal ID pollution
assert.strictEqual(parseSavedThemePreference('dark'), 'dark');
assert.strictEqual(parseSavedThemePreference('light'), 'light');
assert.strictEqual(parseSavedThemePreference('system'), 'system');
assert.strictEqual(parseSavedThemePreference('christmas-2026'), 'dark');
assert.strictEqual(parseSavedThemePreference(null), 'dark');
assert.strictEqual(resolveAppearanceMode(parseSavedThemePreference(null), false), 'dark');

// TEST 11: Mobile particle reduction & Light/Dark completeness across all themes
for (const camp of [DEFAULT_BRAND_CAMPAIGN, ...seasonalCampaigns]) {
  assert.ok(camp.palettes.light.background && camp.palettes.light.text);
  assert.ok(camp.palettes.dark.background && camp.palettes.dark.text);
  if (camp.snowfall.desktopCount > 0) {
    assert.ok(camp.snowfall.mobileCount < camp.snowfall.desktopCount);
  }
}

// TEST 12: Reduced motion disables ambient seasonal motion
assert.strictEqual(shouldRenderSeasonalMotion(true, true), false);
assert.strictEqual(shouldRenderSeasonalMotion(false, true), true);
assert.strictEqual(shouldRenderSeasonalMotion(false, false), false);
console.log('✓ TEST 8 to TEST 12 appearance, mobile, & reduced-motion checks passed');

console.log('5. Verifying Bilingual Seasonal Content Completeness...');
assert.strictEqual(christmasContent.en.section.headline, 'Christmas at Little Flowers');
assert.strictEqual(newYear2027Content.en.section.headline, 'Fresh Beginnings at Little Flowers');
assert.strictEqual(newYear2027Content.si.section.headline, 'නව වසරක සුන්දර ආරම්භයක් සමඟ Little Flowers!');
assert.ok(christmasShowcaseItems.length >= 4 && newYearShowcaseItems.length >= 4);
console.log('✓ Bilingual Christmas & January 2027 content checks passed');

console.log('All Year-Round Theme System automated tests passed successfully!');
