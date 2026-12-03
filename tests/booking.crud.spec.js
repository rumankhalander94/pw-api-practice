const { test, expect } = require('../fixtures');
const { buildBooking } = require('../data/bookingData');

test.describe('Booking CRUD', () => {
  test('@smoke create a booking', async ({ bookingApi }) => {
    const payload = buildBooking();
    const res = await bookingApi.create(payload);
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body.bookingid).toBeGreaterThan(0);
    expect(body.booking).toMatchObject({
      firstname: payload.firstname,
      lastname: payload.lastname,
      totalprice: payload.totalprice,
    });

    await bookingApi.remove(body.bookingid); // cleanup
  });

  test('get a booking by id', async ({ bookingApi, booking }) => {
    const res = await bookingApi.getById(booking.id);
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject({
      firstname: booking.payload.firstname,
      lastname: booking.payload.lastname,
    });
  });

  test('full update (PUT) replaces the booking', async ({ bookingApi, booking }) => {
    const updated = buildBooking({ firstname: 'Updated' });
    const res = await bookingApi.update(booking.id, updated);
    expect(res.status()).toBe(200);
    expect((await res.json()).firstname).toBe('Updated');
  });

  test('partial update (PATCH) changes only given fields', async ({ bookingApi, booking }) => {
    const res = await bookingApi.partialUpdate(booking.id, { lastname: 'Patched' });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.lastname).toBe('Patched');
    expect(body.firstname).toBe(booking.payload.firstname);
  });

  test('delete a booking, then it returns 404', async ({ bookingApi }) => {
    const { bookingid } = await (await bookingApi.create(buildBooking())).json();

    const del = await bookingApi.remove(bookingid);
    expect(del.status()).toBe(201); // Restful-Booker returns 201 on delete

    const get = await bookingApi.getById(bookingid);
    expect(get.status()).toBe(404);
  });
});
