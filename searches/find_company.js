const { BASE_URL, COMPANY_SAMPLE, COMPANY_OUTPUT_FIELDS } = require('../lib');

const perform = async (z, bundle) => {
  const { company_id, search, qualified_only } = bundle.inputData || {};

  if (company_id) {
    const response = await z.request({
      url: `${BASE_URL}/companies/${encodeURIComponent(company_id)}`,
      method: 'GET',
    });
    return response.data ? [response.data] : [];
  }

  const body = {
    qualified_only: Boolean(qualified_only),
    limit: 25,
  };
  if (search) {
    body.search = search;
  }

  const response = await z.request({
    url: `${BASE_URL}/companies/query`,
    method: 'POST',
    body,
  });

  return (response.data && response.data.companies) || [];
};

module.exports = {
  key: 'find_company',
  noun: 'Company',
  display: {
    label: 'Find Company',
    description: 'Finds a company in Autotouch by name, domain, or Company ID.',
  },
  operation: {
    inputFields: [
      {
        key: 'search',
        label: 'Search Query',
        type: 'string',
        required: false,
        helpText: 'Search by company name or website domain.',
      },
      {
        key: 'company_id',
        label: 'Company ID',
        type: 'string',
        dynamic: 'new_company.id.name',
        required: false,
        helpText: 'Optional exact Company ID lookup (takes precedence over Search Query).',
      },
      {
        key: 'qualified_only',
        label: 'Qualified Only',
        type: 'boolean',
        required: false,
        default: 'false',
      },
    ],
    perform,
    sample: COMPANY_SAMPLE,
    outputFields: COMPANY_OUTPUT_FIELDS,
  },
};
