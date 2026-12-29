const test = require('node:test');
const assert = require('node:assert/strict');
const rng = require('../index.cjs');

test('exports all expected functions and backward-compatible alias', () => {
    assert.equal(typeof rng.isRdrandSupported, 'function');
    assert.equal(rng.isRrdrandSupported, rng.isRdrandSupported);
    assert.equal(typeof rng.rdRand32, 'function');
    assert.equal(typeof rng.rdRand64, 'function');
    assert.equal(typeof rng.rdSeed32, 'function');
    assert.equal(typeof rng.rdSeed64, 'function');
    assert.equal(typeof rng.normalizeUint32, 'function');
    assert.equal(typeof rng.normalizeUint64, 'function');
});

test('isRdrandSupported returns 0 or 1', () => {
    const supported = rng.isRdrandSupported();
    assert.ok(supported === 0 || supported === 1, `unexpected value: ${supported}`);
});

test('rdRand32 and rdRand64 produce valid unsigned values when supported', () => {
    if (!rng.isRdrandSupported()) {
        return;
    }
    const r32 = rng.rdRand32();
    assert.equal(typeof r32, 'number');
    assert.ok(Number.isInteger(r32) && r32 >= 0 && r32 <= 0xFFFFFFFF);

    const r64 = rng.rdRand64();
    assert.ok(typeof r64 === 'number' || typeof r64 === 'bigint');
    const r64Big = BigInt(r64);
    assert.ok(r64Big >= 0n && r64Big <= 0xFFFFFFFFFFFFFFFFn);

    const n32 = rng.normalizeUint32(r32);
    assert.ok(n32 >= 0 && n32 <= 1);

    const n64 = rng.normalizeUint64(r64);
    assert.ok(n64 >= 0 && n64 <= 1);
});

test('normalizeUint32 and normalizeUint64 handle boundary values', () => {
    assert.equal(rng.normalizeUint32(0), 0);
    assert.equal(rng.normalizeUint32(0xFFFFFFFF), 1);

    assert.equal(rng.normalizeUint64(0), 0);
    assert.equal(rng.normalizeUint64(0n), 0);
    assert.equal(rng.normalizeUint64(0xFFFFFFFFFFFFFFFFn), 1);
});
