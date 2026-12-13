const test = require('node:test');
const assert = require('node:assert');
const { detectRedLines } = require('../public/js/redlines.js');

const kinds = (text, opts) => detectRedLines(text, opts).map((f) => f.kind);

test('finds emails, phone numbers and credentials', () => {
  const k = kinds('Email jo@example.com or call 250-555-0143. password: hunter2');
  assert.deepStrictEqual(k, ['Email address', 'Phone number', 'Password or credential']);
});

test('finds a Canadian SIN in Canada and a US SSN in the US', () => {
  assert.ok(kinds('SIN 046 454 286', { country: 'CA' }).includes('Possible Social Insurance Number'));
  assert.ok(kinds('SSN 123-45-6789', { country: 'US' }).includes('Possible Social Security number'));
});

test('finds a valid card number but not a random long number', () => {
  assert.ok(kinds('card 4111 1111 1111 1111').includes('Payment card number'));
  assert.ok(!kinds('order 1234 5678 9012 3456').includes('Payment card number'));
});
