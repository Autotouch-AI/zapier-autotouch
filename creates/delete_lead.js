const { BASE_URL } = require('../lib');

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `${BASE_URL}/leads/delete`,
    method: 'POST',
    body: {
      selection: {
        mode: 'ids',
        ids: [bundle.inputData.lead_id],
      },
    },
  });
  return response.data;
};

module.exports = {
  key: 'delete_lead',
  noun: 'Lead',
  display: {
    label: 'Delete Lead',
    description: 'Deletes a lead in Autotouch by its ID.',
  },
  operation: {
    inputFields: [
      { key: 'lead_id', label: 'Lead ID', type: 'string', dynamic: 'new_lead.id.email', required: true },
    ],
    perform,
    sample: { deleted_count: 1 },
    outputFields: [{ key: 'deleted_count', label: 'Deleted Count', type: 'integer' }],
  },
};
