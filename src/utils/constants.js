/** Application-wide constants. */

export const APP_NAME = 'Student Feedback Portal';

export const APP_TAGLINE =
  'We value your feedback. Please complete the form below to help us improve our training programmes.';

export const ROUTES = {
  HOME: '/',
  FEEDBACK: '/feedback',
  THANK_YOU: '/thank-you',
};

export const RATING_MIN = 1;
export const RATING_MAX = 5;

export const RATING_OPTIONS = Array.from(
  { length: RATING_MAX - RATING_MIN + 1 },
  (_, index) => RATING_MIN + index,
);

export const FEEDBACK_MAX_LENGTH = 500;

export const SUCCESS_MESSAGE =
  'Thank you — your feedback has been submitted successfully.';
