const { test, expect } = require('@playwright/test');

test('@smoke booking list endpoint responds', async ({ request }) => {
  const res = await request.get('/booking');
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(Array.isArray(body)).toBeTruthy();
  expect(body[0]).toHaveProperty('bookingid');
});
