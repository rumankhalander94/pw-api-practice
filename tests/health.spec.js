const { test, expect } = require('../fixtures');

test('@smoke API health check responds', async ({ pingApi }) => {
  const res = await pingApi.ping();
  expect(res.status()).toBe(201); // Restful-Booker returns 201 Created for /ping
});