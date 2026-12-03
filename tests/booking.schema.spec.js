const { test, expect } = require('../fixtures');
const { buildBooking } = require('../data/bookingData');
const { validateSchema } = require('../utils/schemaValidator');
const {
  bookingSchema,
  createBookingResponseSchema,
  bookingListSchema,
} = require('../schemas/booking.schema');

test.describe('Booking schema validation', () => {
  test('GET /booking matches the list schema', async ({ bookingApi }) => {
    const res = await bookingApi.list();
    const { valid, errors } = validateSchema(bookingListSchema, await res.json());
    expect(valid, errors).toBe(true);
  });

  test('POST /booking response matches the create schema', async ({ bookingApi }) => {
    const res = await bookingApi.create(buildBooking());
    const body = await res.json();
    const { valid, errors } = validateSchema(createBookingResponseSchema, body);
    expect(valid, errors).toBe(true);

    await bookingApi.remove(body.bookingid); // cleanup
  });

  test('GET /booking/:id matches the booking schema', async ({ bookingApi, booking }) => {
    const res = await bookingApi.getById(booking.id);
    const { valid, errors } = validateSchema(bookingSchema, await res.json());
    expect(valid, errors).toBe(true);
  });

  test('schema catches a wrong data type', async () => {
    const bad = { ...buildBooking(), totalprice: 'one hundred' };
    const { valid, errors } = validateSchema(bookingSchema, bad);
    expect(valid).toBe(false);
    expect(errors).toContain('totalprice');
  });
});