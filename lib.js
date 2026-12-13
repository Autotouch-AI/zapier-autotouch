const BASE_URL = 'https://app.autotouch.ai/api';

const LEAD_STATUS_CHOICES = {
  new: 'New',
  qualified: 'Qualified',
  contacting: 'Contacting',
  converted: 'Converted',
  customer: 'Customer',
  unqualified: 'Unqualified',
  bad_data: 'Bad Data',
  nurture: 'Nurture',
  do_not_contact: 'Do Not Contact',
};

const stripEmpty = (obj) => {
  const cleaned = {};
  for (const [key, value] of Object.entries(obj || {})) {
    if (value !== undefined && value !== null && value !== '') {
      cleaned[key] = value;
    }
  }
  return cleaned;
};

const LEAD_SAMPLE = {
  id: '69e000000000000000000001',
  first_name: 'Alex',
  last_name: 'Rivera',
  email: 'alex.rivera@acme.com',
  title: 'VP of Sales',
  company_name: 'Acme Corp',
  company_domain: 'acme.com',
  lead_status: 'qualified',
  city: 'New York',
  state: 'NY',
  country: 'United States',
};

const COMPANY_SAMPLE = {
  id: '69e000000000000000000002',
  name: 'Acme Corp',
  domain: 'acme.com',
  industry: 'Software',
  employee_count: 120,
  city: 'New York',
  state: 'NY',
  country: 'United States',
};

const LEAD_OUTPUT_FIELDS = [
  { key: 'id', label: 'Lead ID' },
  { key: 'first_name', label: 'First Name' },
  { key: 'last_name', label: 'Last Name' },
  { key: 'email', label: 'Email' },
  { key: 'title', label: 'Job Title' },
  { key: 'company_name', label: 'Company Name' },
  { key: 'company_domain', label: 'Company Domain' },
  { key: 'linkedin_url', label: 'LinkedIn URL' },
  { key: 'phone_number', label: 'Phone Number' },
  { key: 'lead_status', label: 'Lead Status' },
  { key: 'city', label: 'City' },
  { key: 'state', label: 'State' },
  { key: 'country', label: 'Country' },
  { key: 'notes', label: 'Notes' },
];

const COMPANY_OUTPUT_FIELDS = [
  { key: 'id', label: 'Company ID' },
  { key: 'name', label: 'Company Name' },
  { key: 'domain', label: 'Domain' },
  { key: 'industry', label: 'Industry' },
  { key: 'employee_count', label: 'Employee Count', type: 'integer' },
  { key: 'phone', label: 'Phone' },
  { key: 'linkedin_url', label: 'LinkedIn URL' },
  { key: 'city', label: 'City' },
  { key: 'state', label: 'State' },
  { key: 'country', label: 'Country' },
];

module.exports = {
  BASE_URL,
  LEAD_STATUS_CHOICES,
  stripEmpty,
  LEAD_SAMPLE,
  COMPANY_SAMPLE,
  LEAD_OUTPUT_FIELDS,
  COMPANY_OUTPUT_FIELDS,
};
