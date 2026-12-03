const { faker } = require('@faker-js/faker');

function buildBooking(overrides = {}) {
  return {
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    totalprice: faker.number.int({ min: 50, max: 1000 }),
    depositpaid: faker.datatype.boolean(),
    bookingdates: { checkin: '2026-12-10', checkout: '2026-12-15' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}

module.exports = { buildBooking };
