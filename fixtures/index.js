const base = require('@playwright/test');
const { AuthClient } = require('../clients/authClient');
const { BookingClient } = require('../clients/bookingClient');
const { PingClient } = require('../clients/pingClient');
const { buildBooking } = require('../data/bookingData');
const { validateSchema } = require('../utils/schemaValidator');

const test = base.test.extend({
  authApi: async ({ request }, use) => {
    await use(new AuthClient(request));
  },

  pingApi: async ({ request }, use) => {
    await use(new PingClient(request));
  },

  token: async ({ authApi }, use) => {
    await use(await authApi.getToken());
  },

  bookingApi: async ({ request, token }, use) => {
    await use(new BookingClient(request, token));
  },

  booking: async ({ bookingApi }, use) => {
    const payload = buildBooking();
    const res = await bookingApi.create(payload);
    const { bookingid } = await res.json();
    await use({ id: bookingid, payload });
    await bookingApi.remove(bookingid);
  },
});

const expect = base.expect.extend({
  async toMatchSchema(received, schema) {
    // Accept either a Playwright APIResponse or plain data
    const data =
      received && typeof received.json === 'function' ? await received.json() : received;

    const { valid, errors } = validateSchema(schema, data);

    return {
      name: 'toMatchSchema',
      pass: valid,
      message: () =>
        valid
          ? 'Expected data NOT to match the schema, but it did'
          : `Schema validation failed:\n${errors}`,
    };
  },
});

module.exports = { test, expect };