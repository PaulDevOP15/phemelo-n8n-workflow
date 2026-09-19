import { FEEDBACK_MAX_LENGTH, RATING_MAX, RATING_MIN } from './constants';

/** Practical email pattern: local@domain.tld with a real TLD */
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export const isNonEmptyString = (value) =>
  typeof value === 'string' && value.trim().length > 0;

export const isValidEmail = (value) => {
  if (!isNonEmptyString(value)) return false;
  return EMAIL_REGEX.test(value.trim());
};

export const isValidRating = (value) => {
  const number = Number(value);
  return Number.isInteger(number) && number >= RATING_MIN && number <= RATING_MAX;
};

/**
 * Validate a single field. Returns an empty string when valid.
 * @param {string} fieldName
 * @param {object} formData
 * @returns {string}
 */
export const getFieldError = (fieldName, formData) => {
  switch (fieldName) {
    case 'studentName':
      return isNonEmptyString(formData.studentName)
        ? ''
        : 'Student name is required.';

    case 'email':
      if (!isNonEmptyString(formData.email)) {
        return 'Email address is required.';
      }
      return isValidEmail(formData.email)
        ? ''
        : 'Please enter a valid email address.';

    case 'courseName':
      return isNonEmptyString(formData.courseName)
        ? ''
        : 'Course name is required.';

    case 'rating':
      return isValidRating(formData.rating) ? '' : 'Please select a rating.';

    case 'feedbackMessage':
      if (!isNonEmptyString(formData.feedbackMessage)) {
        return 'Feedback message is required.';
      }
      if (formData.feedbackMessage.length > FEEDBACK_MAX_LENGTH) {
        return `Feedback must be ${FEEDBACK_MAX_LENGTH} characters or fewer.`;
      }
      return '';

    default:
      return '';
  }
};

/**
 * @param {object} formData
 * @returns {{ isValid: boolean, errors: Record<string, string> }}
 */
export const validateFeedbackForm = (formData) => {
  const fieldNames = [
    'studentName',
    'email',
    'courseName',
    'rating',
    'feedbackMessage',
  ];

  const errors = {};

  fieldNames.forEach((fieldName) => {
    const message = getFieldError(fieldName, formData);
    if (message) {
      errors[fieldName] = message;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
