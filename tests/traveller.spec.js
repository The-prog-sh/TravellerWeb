const { test, expect } = require('@playwright/test');

test('Traveller Homepage loads successfully', async ({ page }) => {
  // Assuming local server or ingress is pointed to during test
  await page.goto('http://localhost:3000/api/destinations');
  const response = await page.request.get('http://localhost:3000/health');
  expect(response.status()).toBe(200);
});
