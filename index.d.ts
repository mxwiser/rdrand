/**
 * Checks if the CPU supports the RDRAND instruction.
 * @returns 1 if supported, 0 if not supported.
 */
export function isRdrandSupported(): number;

/**
 * Checks if the CPU supports the RDRAND instruction.
 * @deprecated Use `isRdrandSupported` instead. Kept for backward compatibility.
 * @returns 1 if supported, 0 if not supported.
 */
export function isRrdrandSupported(): number;

/**
 * Generates a 32-bit unsigned random integer using RDRAND.
 * @returns An unsigned integer between 0x00000000 and 0xFFFFFFFF.
 */
export function rdRand32(): number;

/**
 * Generates a 64-bit unsigned random integer using RDRAND.
 * @returns An unsigned 64-bit integer (`number` when within safe integer range, otherwise `bigint`).
 */
export function rdRand64(): number | bigint;

/**
 * Generates a 32-bit unsigned random integer using RDSEED.
 * @returns An unsigned integer between 0x00000000 and 0xFFFFFFFF.
 */
export function rdSeed32(): number;

/**
 * Generates a 64-bit unsigned random integer using RDSEED.
 * @returns An unsigned 64-bit integer (`number` when within safe integer range, otherwise `bigint`).
 */
export function rdSeed64(): number | bigint;

/**
 * Normalizes a 32-bit unsigned integer to the [0, 1] range.
 * @returns A floating-point number between 0 and 1 (inclusive).
 */
export function normalizeUint32(uint32: number): number;

/**
 * Normalizes a 64-bit unsigned integer to the [0, 1] range.
 * @returns A floating-point number between 0 and 1 (inclusive).
 * @remarks Due to IEEE 754 double precision limitations, values exceeding 2^53 lose lower-bit precision.
 */
export function normalizeUint64(uint64: number | bigint): number;
