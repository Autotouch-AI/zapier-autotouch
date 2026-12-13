import { describe, expect, it } from 'vitest';
import zapier from 'zapier-platform-core';
import App from '../index.js';

const appTester = zapier.createAppTester(App);

describe('zapier-autotouch schema & structure', () => {
  it('exposes auth, 2 triggers, 2 searches, and 6 creates', () => {
    expect(App.authentication.type).toBe('custom');
    expect(Object.keys(App.triggers).sort()).toEqual(['new_company', 'new_lead']);
    expect(Object.keys(App.searches).sort()).toEqual(['find_company', 'find_lead']);
    expect(Object.keys(App.creates).sort()).toEqual([
      'create_company',
      'create_lead',
      'delete_company',
      'delete_lead',
      'update_company',
      'update_lead',
    ]);
  });

  it('injects Authorization Bearer header via beforeRequest', () => {
    const req = App.beforeRequest[0](
      { url: 'https://app.autotouch.ai/api/auth/check', headers: {} },
      {},
      { authData: { apiKey: 'stk_placeholder' } },
    );
    expect(req.headers.Authorization).toBe('Bearer stk_placeholder');
  });

  it('compiles cleanly with appTester', () => {
    expect(typeof appTester).toBe('function');
  });
});
