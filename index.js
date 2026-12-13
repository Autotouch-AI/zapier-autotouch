const { version } = require('./package.json');
const { version: platformVersion } = require('zapier-platform-core');

const { authentication, befores, afters } = require('./authentication');
const newLeadTrigger = require('./triggers/new_lead');
const newCompanyTrigger = require('./triggers/new_company');
const findLeadSearch = require('./searches/find_lead');
const findCompanySearch = require('./searches/find_company');
const createLeadAction = require('./creates/create_lead');
const updateLeadAction = require('./creates/update_lead');
const deleteLeadAction = require('./creates/delete_lead');
const createCompanyAction = require('./creates/create_company');
const updateCompanyAction = require('./creates/update_company');
const deleteCompanyAction = require('./creates/delete_company');

module.exports = {
  version,
  platformVersion,

  flags: {
    cleanInputData: false,
  },

  authentication,

  beforeRequest: [...befores],
  afterResponse: [...afters],

  triggers: {
    [newLeadTrigger.key]: newLeadTrigger,
    [newCompanyTrigger.key]: newCompanyTrigger,
  },

  searches: {
    [findLeadSearch.key]: findLeadSearch,
    [findCompanySearch.key]: findCompanySearch,
  },

  creates: {
    [createLeadAction.key]: createLeadAction,
    [updateLeadAction.key]: updateLeadAction,
    [deleteLeadAction.key]: deleteLeadAction,
    [createCompanyAction.key]: createCompanyAction,
    [updateCompanyAction.key]: updateCompanyAction,
    [deleteCompanyAction.key]: deleteCompanyAction,
  },
};
