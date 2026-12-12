const test = require('node:test');
const assert = require('node:assert/strict');
const { talks } = require('./talks');
test('the meetup has distinct talks and a choice of lightning talks', () => {
  assert.equal(new Set(talks.map(t => t.title)).size, talks.length);
  assert.ok(talks.filter(t => t.minutes === 5).length >= 2);
});
const { filterTalks } = require('./talks');
test('filterTalks matches title or service, ignoring case and whitespace', () => {
  assert.deepEqual(filterTalks('  lambda ').map(t => t.service), ['Lambda']);
  assert.deepEqual(filterTalks('NAT gateway').map(t => t.service), ['VPC']);
  assert.deepEqual(filterTalks('dynamo').map(t => t.service), ['DynamoDB']);
  assert.deepEqual(filterTalks('my ').map(t => t.service), ['Lambda', 'Bedrock']);
});
test('filterTalks returns all talks in order for a blank query', () => {
  assert.deepEqual(filterTalks(''), talks);
  assert.deepEqual(filterTalks('   '), talks);
  assert.deepEqual(filterTalks(), talks);
});
test('filterTalks returns an empty list when nothing matches', () => {
  assert.deepEqual(filterTalks('kubernetes'), []);
});
test('filterTalks combines the 5 min toggle with the query', () => {
  const five = { fiveMinOnly: true };
  assert.deepEqual(filterTalks('', five).map(t => t.service), ['VPC', 'Lambda']);
  assert.deepEqual(filterTalks('lambda', five).map(t => t.service), ['Lambda']);
  assert.deepEqual(filterTalks('s3', five), []);
  assert.deepEqual(filterTalks('my ', five).map(t => t.service), ['Lambda']);
  assert.deepEqual(filterTalks('lambda', { fiveMinOnly: false }).map(t => t.service), ['Lambda']);
});
