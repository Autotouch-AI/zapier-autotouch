const {
  BASE_URL,
  stripEmpty,
  COMPANY_SAMPLE,
  COMPANY_OUTPUT_FIELDS,
} = require('../lib');

const perform = async (z, bundle) => {
  const { company_id, ...fields } = bundle.inputData;
  const body = stripEmpty(fields);
  const response = await z.request({
    url: `${BASE_URL}/companies/${encodeURIComponent(company_id)}`,
    method: 'PATCH',
    body,
  });
  return response.data;
};

module.exports = {
  key: 'update_company',
  noun: 'Company',
  display: {
    label: 'Update Company',
    description: 'Updates an existing company in Autotouch by its ID.',
  },
  operation: {
    inputFields: [
      { key: 'company_id', label: 'Company ID', type: 'string', dynamic: 'new_company.id.name', required: true },
      { key: 'name', label: 'Company Name', type: 'string', required: false },
      { key: 'industry', label: 'Industry', type: 'string', required: false },
      { key: 'employee_count', label: 'Employee Count', type: 'integer', required: false },
      { key: 'phone', label: 'Phone', type: 'string', required: false },
      { key: 'linkedin_url', label: 'LinkedIn URL', type: 'string', required: false },
      { key: 'city', label: 'City', type: 'string', required: false },
      { key: 'state', label: 'State / Region', type: 'string', required: false },
      { key: 'country', label: 'Country', type: 'string', required: false },
    ],
    perform,
    sample: COMPANY_SAMPLE,
    outputFields: COMPANY_OUTPUT_FIELDS,
  },
};
