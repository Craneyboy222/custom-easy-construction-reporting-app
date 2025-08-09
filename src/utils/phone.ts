/* Phone utilities */

// Validate phone number pattern
export function isValidPhoneNumber(phone: string): boolean {
  const phonePattern = /^\+?[1-9]\d{1,14}$/;
  return phonePattern.test(phone);
}

// Format phone number
export function formatPhoneNumber(phone: string): string {
  return phone.replace(/(\d{1,3})(\d{1,3})?(\d{1,4})?$/, (match, p1, p2, p3) => {
    return `(${p1}) ${p2}-${p3}`;
  });
}
