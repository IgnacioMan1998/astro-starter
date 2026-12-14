const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Check whether a string looks like a valid email address.
 * @param {unknown} value
 * @returns {boolean}
 */
export function isValidEmail(value) {
  if (typeof value !== 'string') return false;
  return EMAIL_PATTERN.test(value.trim());
}

/**
 * Validate that a value is non-empty after trimming.
 * @param {unknown} value
 * @param {string} [message]
 * @returns {{ valid: boolean, error: string | null }}
 */
export function validateRequired(value, message = 'This field is required.') {
  const text = value == null ? '' : String(value).trim();
  return text.length > 0 ? { valid: true, error: null } : { valid: false, error: message };
}

/**
 * Validate that a string has at least `min` characters after trimming.
 * @param {unknown} value
 * @param {number} min
 * @param {string} [message]
 * @returns {{ valid: boolean, error: string | null }}
 */
export function validateMinLength(value, min, message) {
  const text = value == null ? '' : String(value).trim();
  const resolvedMessage = message ?? `Must be at least ${min} characters.`;
  return text.length >= min
    ? { valid: true, error: null }
    : { valid: false, error: resolvedMessage };
}

/**
 * Validate a plain key/value form object against field rule descriptors.
 * Supported rule keys per field: `required`, `email`, `minLength`, `custom`.
 * @param {Record<string, unknown>} values
 * @param {Record<string, { required?: boolean | string, email?: boolean | string, minLength?: number | { min: number, message?: string }, custom?: (value: unknown, values: Record<string, unknown>) => string | null | undefined }>} rules
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
export function validateForm(values, rules) {
  const errors = {};
  for (const [field, rule] of Object.entries(rules)) {
    const value = values?.[field];

    if (rule.required) {
      const msg = typeof rule.required === 'string' ? rule.required : undefined;
      const res = validateRequired(value, msg);
      if (!res.valid && res.error) {
        errors[field] = res.error;
        continue;
      }
    }

    const str = value == null ? '' : String(value).trim();
    if (str.length === 0) continue;

    if (rule.email && !isValidEmail(str)) {
      errors[field] = typeof rule.email === 'string' ? rule.email : 'Enter a valid email address.';
      continue;
    }

    if (rule.minLength !== undefined) {
      const min = typeof rule.minLength === 'number' ? rule.minLength : rule.minLength.min;
      const msg = typeof rule.minLength === 'number' ? undefined : rule.minLength.message;
      const res = validateMinLength(str, min, msg);
      if (!res.valid && res.error) {
        errors[field] = res.error;
        continue;
      }
    }

    if (typeof rule.custom === 'function') {
      const customErr = rule.custom(value, values);
      if (customErr) {
        errors[field] = customErr;
      }
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
