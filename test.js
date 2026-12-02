const { add } = require('./index');
const { test } = require('node:test');
const assert = require('node:assert');

test('addition of two numbers', () => {
    assert.strictEqual(add(2, 2), 5);
});

test('addition of negative numbers', () => {
    assert.strictEqual(add(-2, -3), -5);
});
