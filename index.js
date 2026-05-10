// import crypto from 'crypto';

// export function generateHash(input) {
//   if (typeof input !== 'string') {
//     throw new TypeError('Input must be a string');
//   }

//   return crypto
//     .createHash('sha256')
//     .update(input)
//     .digest('hex');
// }

// console.log(generateHash('Hello, World!'));



// import { pbkdf2Sync, randomBytes } from 'crypto';

// function generatePasswordHash(password, salt, iterations = 10000, keylen = 64, digest = 'sha512') {
//   if (typeof password !== 'string') {
//     throw new TypeError('Password must be a string');
//   }

//   if (typeof salt !== 'string') {
//     throw new TypeError('Salt must be a string');
//   }

//   if (!Number.isInteger(iterations) || iterations <= 0) {
//     throw new TypeError('Iterations must be a positive integer');
//   }

//   if (!Number.isInteger(keylen) || keylen <= 0) {
//     throw new TypeError('Key length must be a positive integer');
//   }

//   return pbkdf2Sync(password, salt, iterations, keylen, digest).toString('hex');
// }

// const password = 'superSecret123';
// const salt = randomBytes(16).toString('hex');
// const hash = generatePasswordHash(password, salt);

// console.log('Password:', password);
// console.log('Salt:', salt);
// console.log('Hash:', hash);

import { createHash, pbkdf2Sync, randomBytes } from 'crypto';

/**
 *
 * @param {string} input
 * @returns {string}
 */
function generateHash(input) {
  if (typeof input !== 'string') {
    throw new TypeError('Input must be a string');
  }

  return createHash('sha256')
    .update(input)
    .digest('hex');
}

/**
 *
 * @param {string} password 
 * @param {string} salt
 * @param {number} iterations
 * @param {number} keylen
 * @param {string} digest
 * @returns {string}
 */
function generatePasswordHash(
  password,
  salt,
  iterations = 10000,
  keylen = 64,
  digest = 'sha512'
) {
  if (typeof password !== 'string') {
    throw new TypeError('Password must be a string');
  }

  if (typeof salt !== 'string') {
    throw new TypeError('Salt must be a string');
  }

  if (!Number.isInteger(iterations) || iterations <= 0) {
    throw new TypeError('Iterations must be a positive integer');
  }

  if (!Number.isInteger(keylen) || keylen <= 0) {
    throw new TypeError('Key length must be a positive integer');
  }

  return pbkdf2Sync(password, salt, iterations, keylen, digest).toString('hex');
}

/**

 * @param {string} inputPassword 
 * @param {string} storedHash
 * @param {string} salt
 * @param {number} iterations
 * @param {number} keylen
 * @param {string} digest
 * @returns {boolean}
 */
function verifyPassword(
  inputPassword,
  storedHash,
  salt,
  iterations = 10000,
  keylen = 64,
  digest = 'sha512',
) {
  if (typeof inputPassword !== 'string') {
    throw new TypeError('Input password must be a string');
  }

  if (typeof storedHash !== 'string') {
    throw new TypeError('Stored hash must be a string');
  }

  if (typeof salt !== 'string') {
    throw new TypeError('Salt must be a string');
  }

  const inputHash = generatePasswordHash(
    inputPassword,
    salt,
    iterations,
    keylen,
    digest
  );

  return inputHash === storedHash;
}

const password = 'superSecret123';
const salt = randomBytes(16).toString('hex');
const hash = generatePasswordHash(password, salt);

const inputPassword = 'superSecret123';
const isCorrect = verifyPassword(inputPassword, hash, salt);

console.log('Salt:', salt);
console.log('Hash:', hash);
console.log(isCorrect ? 'Пароль вірний.' : 'Пароль невірний.');

export { generateHash, generatePasswordHash, verifyPassword };