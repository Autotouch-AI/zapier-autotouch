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

const NAIVE_ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?$/;

const normalizeIsoTimestamps = (value) => {
  if (typeof value === 'string') {
    return NAIVE_ISO_RE.test(value) ? `${value}Z` : value;
  }
  if (Array.isArray(value)) {
    return value.map(normalizeIsoTimestamps);
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = normalizeIsoTimestamps(v);
    }
    return out;
  }
  return value;
};

const LEAD_SAMPLE = {
  id: '69e000000000000000000001',
  first_name: 'Alex',
  last_name: 'Rivera',
  title: 'VP of Sales',
  company_domain: 'acme.com',
  lead_status: 'qualified',
  created_at: '2026-01-15T12:00:00Z',
  updated_at: '2026-01-15T12:00:00Z',
};

const COMPANY_SAMPLE = {
  id: '69e000000000000000000002',
  name: 'Acme Corp',
  domain: 'acme.com',
  industry: 'Software',
  city: 'New York',
  country: 'United States',
  created_at: '2026-01-15T12:00:00Z',
  updated_at: '2026-01-15T12:00:00Z',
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
  { key: 'created_at', label: 'Created At', type: 'datetime' },
  { key: 'updated_at', label: 'Updated At', type: 'datetime' },
];

const COMPANY_OUTPUT_FIELDS = [
  { key: 'id', label: 'Company ID' },
  { key: 'name', label: 'Company Name' },
  { key: 'domain', label: 'Domain' },
  { key: 'industry', label: 'Industry' },
  { key: 'company_size', label: 'Company Size', type: 'string' },
  { key: 'company_size_bucket', label: 'Company Size Bucket', type: 'string' },
  { key: 'company_size_raw', label: 'Company Size Raw', type: 'string' },
  { key: 'employee_count', label: 'Employee Count', type: 'integer' },
  { key: 'phone', label: 'Phone' },
  { key: 'linkedin_url', label: 'LinkedIn URL' },
  { key: 'city', label: 'City' },
  { key: 'state', label: 'State' },
  { key: 'country', label: 'Country' },
  { key: 'created_at', label: 'Created At', type: 'datetime' },
  { key: 'updated_at', label: 'Updated At', type: 'datetime' },
];

module.exports = {
  BASE_URL,
  LEAD_STATUS_CHOICES,
  stripEmpty,
  normalizeIsoTimestamps,
  LEAD_SAMPLE,
  COMPANY_SAMPLE,
  LEAD_OUTPUT_FIELDS,
  COMPANY_OUTPUT_FIELDS,
};
