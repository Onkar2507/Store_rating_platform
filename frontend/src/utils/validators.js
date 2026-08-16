// Mirrors backend/src/middleware/validate.js exactly. These give the user
// instant feedback; the backend is still the source of truth and re-checks
// everything server-side.

const NAME_MIN = 20;
const NAME_MAX = 60;
const ADDRESS_MAX = 400;
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 16;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_UPPERCASE = /[A-Z]/;
const PASSWORD_SPECIAL = /[!@#$%^&*(),.?":{}|<>_\-+=[\]/\\;'`~]/;

export function validateName(name) {
  if (!name) return 'Name is required';
  if (name.length < NAME_MIN || name.length > NAME_MAX) {
    return `Name must be between ${NAME_MIN} and ${NAME_MAX} characters (currently ${name.length})`;
  }
  return null;
}

export function validateAddress(address) {
  if (address && address.length > ADDRESS_MAX) {
    return `Address must be at most ${ADDRESS_MAX} characters`;
  }
  return null;
}

export function validateEmail(email) {
  if (!email || !EMAIL_REGEX.test(email)) {
    return 'Enter a valid email address';
  }
  return null;
}

export function validatePassword(password) {
  if (!password) return 'Password is required';
  if (password.length < PASSWORD_MIN || password.length > PASSWORD_MAX) {
    return `Password must be between ${PASSWORD_MIN} and ${PASSWORD_MAX} characters`;
  }
  if (!PASSWORD_UPPERCASE.test(password)) {
    return 'Password needs at least one uppercase letter';
  }
  if (!PASSWORD_SPECIAL.test(password)) {
    return 'Password needs at least one special character';
  }
  return null;
}

export function validateRating(rating) {
  const n = Number(rating);
  if (!Number.isInteger(n) || n < 1 || n > 5) {
    return 'Rating must be between 1 and 5';
  }
  return null;
}
