/* Address utilities */

// Validate postal code format
export function isValidPostalCode(postalCode: string, countryCode: string): boolean {
  const postalCodePatterns: { [key: string]: RegExp } = {
    'US': /^\d{5}(-\d{4})?$/,
    'CA': /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/
    // Add more country-specific patterns as needed
  };
  const pattern = postalCodePatterns[countryCode.toUpperCase()];
  return pattern ? pattern.test(postalCode) : false;
}

// Format address object as a string
interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export function formatAddress(address: Address): string {
  return `${address.street}, ${address.city}, ${address.state}, ${address.postalCode}, ${address.country}`;
}
