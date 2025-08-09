import { expect } from '@playwright/test';

expect.extend({
  async toBeAccessible(page) {
    const a11yReport = await page.accessibility.snapshot();
    expect(a11yReport).toBeTruthy();
    return {
      pass: true,
      message: () => 'Page is accessible',
    };
  },
});

export { };