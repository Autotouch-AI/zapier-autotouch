const { BASE_URL, COMPANY_SAMPLE, COMPANY_OUTPUT_FIELDS, normalizeIsoTimestamps } = require('../lib');

const perform = async (z, bundle) => {
  const body = {
    qualified_only: Boolean(bundle.inputData && bundle.inputData.qualified_only),
    sort: 'created_at',
    order: 'desc',
    limit: 25,
  };
  if (bundle.inputData && bundle.inputData.search) {
    body.search = bundle.inputData.search;
  }

  const response = await z.request({
    url: `${BASE_URL}/companies/query`,
    method: 'POST',
    body,
  });

  const companies = (response.data && response.data.companies) || [];
  return companies.map(normalizeIsoTimestamps);
};

module.exports = {
  key: 'new_company',
  noun: 'Company',
  display: {
    label: 'New Company',
    description: 'Triggers when a new company is added in Autotouch.',
  },
  operation: {
    inputFields: [
      {
        key: 'search',
        label: 'Filter Query',
        type: 'string',
        required: false,
        helpText: 'Optional text filter matching company name or domain.',
      },
      {
        key: 'qualified_only',
        label: 'Qualified Only',
        type: 'boolean',
        required: false,
        default: 'false',
        helpText: 'When enabled, only return qualified companies.',
      },
    ],
    perform,
    sample: COMPANY_SAMPLE,
    outputFields: COMPANY_OUTPUT_FIELDS,
  },
};
