const { BASE_URL } = require('../lib');

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `${BASE_URL}/companies/delete`,
    method: 'POST',
    body: {
      selection: {
        mode: 'ids',
        ids: [bundle.inputData.company_id],
      },
    },
  });
  return response.data;
};

module.exports = {
  key: 'delete_company',
  noun: 'Company',
  display: {
    label: 'Delete Company',
    description: 'Deletes a company in Autotouch by its ID.',
  },
  operation: {
    inputFields: [
      { key: 'company_id', label: 'Company ID', type: 'string', dynamic: 'new_company.id.name', required: true },
    ],
    perform,
    sample: { deleted_count: 1 },
    outputFields: [{ key: 'deleted_count', label: 'Deleted Count', type: 'integer' }],
  },
};
