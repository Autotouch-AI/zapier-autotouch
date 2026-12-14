const { BASE_URL, LEAD_SAMPLE, LEAD_OUTPUT_FIELDS, normalizeIsoTimestamps } = require('../lib');

const perform = async (z, bundle) => {
  const body = {
    pagination: { limit: 25 },
    sort: [{ field: 'created_at', direction: 'desc' }],
  };
  if (bundle.inputData && bundle.inputData.search) {
    body.search = bundle.inputData.search;
  }

  const response = await z.request({
    url: `${BASE_URL}/leads/query`,
    method: 'POST',
    body,
  });

  const leads = (response.data && response.data.leads) || [];
  return leads.map(normalizeIsoTimestamps);
};

module.exports = {
  key: 'new_lead',
  noun: 'Lead',
  display: {
    label: 'New Lead',
    description: 'Triggers when a new lead is added in Autotouch.',
  },
  operation: {
    inputFields: [
      {
        key: 'search',
        label: 'Filter Query',
        type: 'string',
        required: false,
        helpText: 'Optional text filter matching lead name, email, title, or company.',
      },
    ],
    perform,
    sample: LEAD_SAMPLE,
    outputFields: LEAD_OUTPUT_FIELDS,
  },
};
