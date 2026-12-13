const { BASE_URL } = require('./lib');

const includeApiKey = (request, z, bundle) => {
  if (bundle.authData && bundle.authData.apiKey) {
    request.headers = request.headers || {};
    request.headers.Authorization = `Bearer ${bundle.authData.apiKey}`;
    request.headers.Accept = 'application/json';
  }
  return request;
};

const handleHttpErrors = (response, z) => {
  if (response.status >= 400) {
    let message = `Request failed with status ${response.status}`;
    const data = response.json;
    if (data) {
      if (Array.isArray(data.detail) && data.detail[0] && data.detail[0].msg) {
        message = data.detail.map((item) => item.msg).join('; ');
      } else if (typeof data.detail === 'string') {
        message = data.detail;
      } else if (typeof data.message === 'string') {
        message = data.message;
      }
    }
    if (response.status === 401) {
      throw new z.errors.RefreshAuthError(message);
    }
    throw new z.errors.Error(message, 'AutotouchApiError', response.status);
  }
  return response;
};

const testAuth = async (z) => {
  const response = await z.request({
    url: `${BASE_URL}/auth/check`,
    method: 'GET',
  });
  return response.data;
};

const authentication = {
  type: 'custom',
  fields: [
    {
      key: 'apiKey',
      label: 'Developer API Key',
      type: 'password',
      required: true,
      helpText:
        'Generate a scoped Developer API Key in [Autotouch Settings → Developer API Keys](https://app.autotouch.ai) (see [API docs](https://www.autotouch.ai/docs/api) for scopes: leads:read, leads:write, companies:read, companies:write).',
    },
  ],
  test: testAuth,
  connectionLabel: '{{email}}',
};

module.exports = {
  authentication,
  befores: [includeApiKey],
  afters: [handleHttpErrors],
};
