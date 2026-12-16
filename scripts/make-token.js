// Returns a token for testing the API by hand (for example in Postman).
// Usage: node scripts/make-token.js [id] [role]
//
// The secret is read from the project root .env file (JWT_SECRET), the same
// file the server uses, so the token it prints is accepted by the API.
require('dotenv').config({ path: require('path').resolve(__dirname, '..', '.env'), quiet: true });

const jwt = require('jsonwebtoken');

// Validate the user id. Default to 1 when it is not given.
const rawId = process.argv[2];
const id = rawId === undefined ? 1 : Number(rawId);
if (!Number.isInteger(id) || id <= 0) {
  console.error('id must be a positive integer');
  process.exit(1);
}

// Validate the role. Default to 'clerk' when it is not given.
const role = process.argv[3] || 'clerk';
if (typeof role !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(role)) {
  console.error('role must be a simple word (letters, digits, _ or -)');
  process.exit(1);
}

const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 16) {
  console.error('JWT_SECRET is missing or too short. Copy .env.example to .env and set a strong secret.');
  process.exit(1);
}

const expiresIn = process.env.JWT_EXPIRES_IN || '1h';

let token;
try {
  token = jwt.sign({ id, role }, secret, { algorithm: 'HS256', expiresIn });
} catch (err) {
  console.error('Could not create token:', err.message);
  process.exit(1);
}

console.log(token);
