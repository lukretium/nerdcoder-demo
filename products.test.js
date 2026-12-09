const test = require('node:test');
const assert = require('node:assert/strict');
const { products } = require('./products');
test('the sample catalog contains three products', () => assert.equal(products.length, 3));
