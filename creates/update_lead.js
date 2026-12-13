const {
  BASE_URL,
  LEAD_STATUS_CHOICES,
  stripEmpty,
  LEAD_SAMPLE,
  LEAD_OUTPUT_FIELDS,
} = require('../lib');

const perform = async (z, bundle) => {
  const { lead_id, ...fields } = bundle.inputData;
  const body = stripEmpty(fields);
  const response = await z.request({
    url: `${BASE_URL}/leads/${encodeURIComponent(lead_id)}`,
    method: 'PUT',
    body,
  });
  return response.data;
};

module.exports = {
  key: 'update_lead',
  noun: 'Lead',
  display: {
    label: 'Update Lead',
    description: 'Updates an existing lead in Autotouch by its ID.',
  },
  operation: {
    inputFields: [
      { key: 'lead_id', label: 'Lead ID', type: 'string', dynamic: 'new_lead.id.email', required: true },
      { key: 'email', label: 'Email', type: 'string', required: false },
      { key: 'first_name', label: 'First Name', type: 'string', required: false },
      { key: 'last_name', label: 'Last Name', type: 'string', required: false },
      { key: 'title', label: 'Job Title', type: 'string', required: false },
      { key: 'company_name', label: 'Company Name', type: 'string', required: false },
      { key: 'company_domain', label: 'Company Domain', type: 'string', required: false },
      { key: 'linkedin_url', label: 'LinkedIn URL', type: 'string', required: false },
      { key: 'phone_number', label: 'Phone Number', type: 'string', required: false },
      { key: 'city', label: 'City', type: 'string', required: false },
      { key: 'state', label: 'State / Region', type: 'string', required: false },
      { key: 'country', label: 'Country', type: 'string', required: false },
      {
        key: 'lead_status',
        label: 'Lead Status',
        type: 'string',
        choices: LEAD_STATUS_CHOICES,
        required: false,
      },
      { key: 'notes', label: 'Notes', type: 'text', required: false },
    ],
    perform,
    sample: LEAD_SAMPLE,
    outputFields: LEAD_OUTPUT_FIELDS,
  },
};
