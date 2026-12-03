const { BaseClient } = require('./baseClient');

class BookingClient extends BaseClient {
  constructor(request, token) {
    super(request);
    this.token = token;
  }

  get authHeaders() {
    return { Cookie: `token=${this.token}` };
  }

  create(payload) {
    return this.request.post('/booking', { data: payload });
  }

  getById(id) {
    return this.request.get(`/booking/${id}`);
  }

  list(params = {}) {
    return this.request.get('/booking', { params });
  }

  update(id, payload) {
    return this.request.put(`/booking/${id}`, { data: payload, headers: this.authHeaders });
  }

  partialUpdate(id, payload) {
    return this.request.patch(`/booking/${id}`, { data: payload, headers: this.authHeaders });
  }

  remove(id) {
    return this.request.delete(`/booking/${id}`, { headers: this.authHeaders });
  }
}

module.exports = { BookingClient };
