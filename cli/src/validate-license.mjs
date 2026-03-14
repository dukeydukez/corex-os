/**
 * Validate a license key against the LemonSqueezy API.
 *
 * Returns { valid: true, instance: ... } on success,
 * or { valid: false, error: '...' } on failure.
 *
 * For free packs, this function is never called.
 * For development, pass skipLicense: true to bypass.
 */

const LEMONSQUEEZY_VALIDATE_URL = 'https://api.lemonsqueezy.com/v1/licenses/validate';

export async function validateLicense(licenseKey) {
  if (!licenseKey || typeof licenseKey !== 'string' || licenseKey.trim() === '') {
    return { valid: false, error: 'No license key provided.' };
  }

  try {
    const response = await fetch(LEMONSQUEEZY_VALIDATE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        license_key: licenseKey.trim(),
      }),
    });

    if (!response.ok) {
      return {
        valid: false,
        error: `License validation failed (HTTP ${response.status}).`,
      };
    }

    const data = await response.json();

    if (data.valid) {
      return { valid: true, instance: data };
    }

    return {
      valid: false,
      error: data.error || 'License key is not valid.',
    };
  } catch (err) {
    return {
      valid: false,
      error: `Could not reach license server: ${err.message}`,
    };
  }
}
