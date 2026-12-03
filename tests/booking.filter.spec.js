const { test, expect } = require('../fixtures');
const { buildBooking } = require('../data/bookingData');

// Create a booking, run the test body, always clean up
async function withBooking(bookingApi, overrides, fn) {
  const res = await bookingApi.create(buildBooking(overrides));
  const { bookingid } = await res.json();
  try {
    await fn(bookingid);
  } finally {
    await bookingApi.remove(bookingid);
  }
}

async function idsFrom(res) {
  return (await res.json()).map((b) => b.bookingid);
}

test.describe('Booking filtering', () => {
  test('filter by firstname returns the matching booking', async ({ bookingApi }) => {
    const firstname = `Fn${Date.now()}`;
    await withBooking(bookingApi, { firstname }, async (id) => {
      const res = await bookingApi.list({ firstname });
      expect(res.status()).toBe(200);
      expect(await idsFrom(res)).toContain(id);
    });
  });

  test('filter by firstname and lastname together', async ({ bookingApi }) => {
    const stamp = Date.now();
    const names = { firstname: `Fn${stamp}`, lastname: `Ln${stamp}` };
    await withBooking(bookingApi, names, async (id) => {
      const res = await bookingApi.list(names);
      expect(await idsFrom(res)).toEqual([id]);
    });
  });

  test('filter by checkin returns bookings with a later checkin date', async ({ bookingApi }) => {
    const bookingdates = { checkin: '2030-01-10', checkout: '2030-01-15' };
    await withBooking(bookingApi, { bookingdates }, async (id) => {
      const dayBefore = await bookingApi.list({ checkin: '2030-01-09' });
      expect(await idsFrom(dayBefore)).toContain(id);

      const yearLater = await bookingApi.list({ checkin: '2031-01-01' });
      expect(await idsFrom(yearLater)).not.toContain(id);
    });
  });

  // KNOWN BUG: the exact checkin date should match (>=) but the API treats it as >.
  // test.fail() passes while the bug exists and fails once the API is fixed,
  // which tells you to update this test.
  test.fail('KNOWN BUG: checkin filter should include the exact date', async ({ bookingApi }) => {
    const bookingdates = { checkin: '2030-01-10', checkout: '2030-01-15' };
    await withBooking(bookingApi, { bookingdates }, async (id) => {
      const res = await bookingApi.list({ checkin: '2030-01-10' });
      expect(await idsFrom(res)).toContain(id);
    });
  });

  test('filter with no match returns an empty list', async ({ bookingApi }) => {
    const res = await bookingApi.list({ firstname: `NoSuchPerson${Date.now()}` });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual([]);
  });
});