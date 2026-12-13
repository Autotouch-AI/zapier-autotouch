const { BASE_URL, LEAD_SAMPLE, LEAD_OUTPUT_FIELDS } = require('../lib');

const perform = async (z, bundle) => {
  const { lead_id, search } = bundle.inputData || {};

  if (lead_id) {
    const response = await z.request({
      url: `${BASE_URL}/leads/${encodeURIComponent(lead_id)}`,
      method: 'GET',
    });
    return response.data ? [response.data] : [];
  }

  const body = {
    pagination: { limit: 25 },
  };
  if (search) {
    body.search = search;
  }

  const response = await z.request({
    url: `${BASE_URL}/leads/query`,
    method: 'POST',
    body,
  });

  return (response.data && response.data.leads) || [];
};

module.exports = {
  key: 'find_lead',
  noun: 'Lead',
  display: {
    label: 'Find Lead',
    description: 'Finds a lead in Autotouch by email, name, company, or Lead ID.',
  },
  operation: {
    inputFields: [
      {
        key: 'search',
        label: 'Search Query',
        type: 'string',
        required: false,
        helpText: 'Search by email, name, job title, or company name.',
      },
      {
        key: 'lead_id',
        label: 'Lead ID',
        type: 'string',
        dynamic: 'new_lead.id.email',
        required: false,
        helpText: 'Optional exact Lead ID lookup (takes precedence over Search Query).',
      },
    ],
    perform,
    sample: LEAD_SAMPLE,
    outputFields: LEAD_OUTPUT_FIELDS,
  },
};
