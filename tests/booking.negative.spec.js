const { test, expect } = require('../fixtures');
const { BookingClient } = require('../clients/bookingClient');
const { buildBooking } = require('../data/bookingData');

test.describe('Booking negative cases', () => {
  test('get a non-existent booking returns 404', async ({ bookingApi }) => {
    const res = await bookingApi.getById(99999999);
    expect(res.status()).toBe(404);
  });

  test('update without a valid token is forbidden', async ({ request, booking }) => {
    const noAuth = new BookingClient(request, 'invalid-token');
    const res = await noAuth.update(booking.id, buildBooking());
    expect(res.status()).toBe(403);
  });

  test('delete without a valid token is forbidden', async ({ request, booking }) => {
    const noAuth = new BookingClient(request, 'invalid-token');
    const res = await noAuth.remove(booking.id);
    expect(res.status()).toBe(403);
  });

  test('create with a missing required field fails', async ({ bookingApi }) => {
    const payload = buildBooking();
    delete payload.firstname;
    const res = await bookingApi.create(payload);
    expect(res.ok()).toBeFalsy(); // the API returns 500 here, which is worth noting as a finding
  });
});
