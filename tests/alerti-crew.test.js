import test from 'node:test';
import assert from 'node:assert/strict';
import { getDemoResponse, PREVIEW_ACTION_RESPONSE } from '../src/alerti/demoResponses.ts';

test('crew explains planned Alerti features without claiming live monitoring', () => {
  assert.match(getDemoResponse('Help me understand Alerti.'), /in-development/i);
  assert.match(getDemoResponse('How do price alerts work?'), /planned/i);
  assert.match(getDemoResponse('How do I connect my Shopify store?'), /not connected/i);
  assert.match(getDemoResponse('How can I configure monitoring schedules?'), /not available/i);
  assert.match(getDemoResponse('What can crew automate?'), /cannot make changes/i);
});
test('crew refuses actual actions instead of pretending to do them', () => {
  for (const request of ['Connect my Shopify store', 'Add an email recipient', 'Start monitoring', 'Send an alert', 'Check monitoring status']) {
    assert.equal(getDemoResponse(request), PREVIEW_ACTION_RESPONSE);
  }
});
test('crew guidance is honest about privacy, availability and new products', () => {
  assert.match(getDemoResponse('What about passwords and privacy?'), /do not share/i);
  assert.match(getDemoResponse('When will Alerti launch?'), /not been announced/i);
  assert.match(getDemoResponse('How do new products work?'), /no catalogs are monitored/i);
});
