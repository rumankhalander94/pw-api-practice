const { test, expect } = require('@playwright/test');
const { AuthClient } = require('../clients/authClient');

test.describe('Auth', () => {
  test('valid credentials return a token', async ({ request }) => {
    const res = await new AuthClient(request).login('admin', 'password123');
    expect(res.status()).toBe(200);
    expect((await res.json()).token).toBeTruthy();
  });

  test('invalid credentials do not return a token', async ({ request }) => {
    const res = await new AuthClient(request).login('admin', 'wrong');
    const body = await res.json();
    expect(body.token).toBeUndefined();
    expect(body.reason).toBe('Bad credentials');
  });
});
