// Shared validation rules, mirrored on the frontend so users get instant
// feedback but the backend never trusts the client.

const NAME_MIN = 20;
const NAME_MAX = 60;
const ADDRESS_MAX = 400;
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 16;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// at least one uppercase, at least one special character
const PASSWORD_UPPERCASE = /[A-Z]/;
const PASSWORD_SPECIAL = /[!@#$%^&*(),.?":{}|<>_\-+=[\]/\\;'`~]/;

function validateName(name) {
  if (typeof name !== 'string') return 'Name is required';
  if (name.length < NAME_MIN || name.length > NAME_MAX) {
    return `Name must be between ${NAME_MIN} and ${NAME_MAX} characters`;
  }
  return null;
}

function validateAddress(address) {
  if (address && address.length > ADDRESS_MAX) {
    return `Address must be at most ${ADDRESS_MAX} characters`;
  }
  return null;
}

function validateEmail(email) {
  if (typeof email !== 'string' || !EMAIL_REGEX.test(email)) {
    return 'A valid email is required';
  }
  return null;
}

function validatePassword(password) {
  if (typeof password !== 'string') return 'Password is required';
  if (password.length < PASSWORD_MIN || password.length > PASSWORD_MAX) {
    return `Password must be between ${PASSWORD_MIN} and ${PASSWORD_MAX} characters`;
  }
  if (!PASSWORD_UPPERCASE.test(password)) {
    return 'Password must contain at least one uppercase letter';
  }
  if (!PASSWORD_SPECIAL.test(password)) {
    return 'Password must contain at least one special character';
  }
  return null;
}

function validateRating(rating) {
  const n = Number(rating);
  if (!Number.isInteger(n) || n < 1 || n > 5) {
    return 'Rating must be an integer between 1 and 5';
  }
  return null;
}

// Express middleware for the common "create user" shape (signup, admin add user)
function validateUserPayload(req, res, next) {
  const { name, email, password, address } = req.body;
  const errors = [
    validateName(name),
    validateEmail(email),
    validatePassword(password),
    validateAddress(address),
  ].filter(Boolean);

  if (errors.length) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }
  next();
}

// For admin creating a store: name, address, email rules apply (no password)
function validateStorePayload(req, res, next) {
  const { name, email, address } = req.body;
  const errors = [
    validateName(name),
    validateEmail(email),
    validateAddress(address),
  ].filter(Boolean);

  if (!req.body.ownerId) {
    errors.push('ownerId is required');
  }

  if (errors.length) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }
  next();
}

function validateRatingPayload(req, res, next) {
  const error = validateRating(req.body.rating);
  if (error) {
    return res.status(400).json({ message: 'Validation failed', errors: [error] });
  }
  next();
}

function validatePasswordUpdatePayload(req, res, next) {
  const error = validatePassword(req.body.newPassword);
  if (error) {
    return res.status(400).json({ message: 'Validation failed', errors: [error] });
  }
  next();
}

module.exports = {
  validateName,
  validateAddress,
  validateEmail,
  validatePassword,
  validateRating,
  validateUserPayload,
  validateStorePayload,
  validateRatingPayload,
  validatePasswordUpdatePayload,
};
