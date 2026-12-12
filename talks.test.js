const test = require('node:test');
const assert = require('node:assert/strict');
const { talks } = require('./talks');
test('the meetup has distinct talks and a choice of lightning talks', () => {
  assert.equal(new Set(talks.map(t => t.title)).size, talks.length);
  assert.ok(talks.filter(t => t.minutes === 5).length >= 2);
});
