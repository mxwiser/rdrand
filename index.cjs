const koffi = require('koffi');
const path = require('path');

let libName;
if (process.platform === 'win32') {
    libName = 'librdrand.dll';
} else if (process.platform === 'linux') {
    libName = 'librdrand.so';
} else {
    throw new Error(`rdrand-lite: unsupported platform "${process.platform}" (only win32 and linux are supported)`);
}

const libPath = path.resolve(__dirname, libName);
const lib = koffi.load(libPath);

const isRdrandSupported = lib.func('int is_rdrand_supported()');

module.exports.isRdrandSupported = isRdrandSupported;
// Legacy alias preserved for backward compatibility
module.exports.isRrdrandSupported = isRdrandSupported;
module.exports.rdRand32 = lib.func('uint32 rdrand32()');
module.exports.rdRand64 = lib.func('uint64 rdrand64()');
module.exports.rdSeed32 = lib.func('uint32 rdseed32()');
module.exports.rdSeed64 = lib.func('uint64 rdseed64()');

const MAX_UINT32 = 0xFFFFFFFF;
const MAX_UINT64 = Number(BigInt('0xFFFFFFFFFFFFFFFF'));

module.exports.normalizeUint32 = (uint32) => {
    return Number(uint32) / MAX_UINT32;
};

module.exports.normalizeUint64 = (uint64) => {
    return Number(uint64) / MAX_UINT64;
};
