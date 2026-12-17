const { test, expect } = require('../fixtures');
const { buildBooking } = require('../data/bookingData');
const {
  bookingSchema,
  createBookingResponseSchema,
  bookingListSchema,
} = require('../schemas/booking.schema');

test.describe('Booking schema validation', () => {
  test('GET /booking matches the list schema', async ({ bookingApi }) => {
    await expect(await bookingApi.list()).toMatchSchema(bookingListSchema);
  });

  test('POST /booking response matches the create schema', async ({ bookingApi }) => {
    const res = await bookingApi.create(buildBooking());
    await expect(res).toMatchSchema(createBookingResponseSchema);

    const { bookingid } = await res.json();
    await bookingApi.remove(bookingid); // cleanup
  });

  test('GET /booking/:id matches the booking schema', async ({ bookingApi, booking }) => {
    await expect(await bookingApi.getById(booking.id)).toMatchSchema(bookingSchema);
  });

  test('schema catches a wrong data type', async () => {
    const bad = { ...buildBooking(), totalprice: 'one hundred' };
    await expect(bad).not.toMatchSchema(bookingSchema);
  });
});