const { BaseClient } = require('./baseClient');

class AuthClient extends BaseClient {
  async login(username, password) {
    return this.request.post('/auth', { data: { username, password } });
  }

  async getToken(
    username = process.env.API_USER || 'admin',
    password = process.env.API_PASSWORD || 'password123'
  ) {
    const res = await this.login(username, password);
    const body = await res.json();
    if (!body.token) throw new Error(`Login failed: ${JSON.stringify(body)}`);
    return body.token;
  }
}

module.exports = { AuthClient };