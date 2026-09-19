/**
 * Central HTTP client for the application.
 * Components and pages must not call Fetch directly — use these helpers.
 */

const FRIENDLY_NETWORK_ERROR =
  'Unable to connect. Please check your internet connection and try again.';
const FRIENDLY_SERVER_ERROR =
  'We could not submit your feedback right now. Please try again shortly.';
const FRIENDLY_UNEXPECTED_ERROR =
  'Something unexpected happened while submitting your feedback. Please try again.';

/**
 * User-facing API error. Technical details stay off the UI.
 */
export class ApiError extends Error {
  /**
   * @param {string} userMessage
   * @param {{ status?: number, cause?: unknown }} [options]
   */
  constructor(userMessage, options = {}) {
    super(userMessage);
    this.name = 'ApiError';
    this.userMessage = userMessage;
    this.status = options.status;
    this.cause = options.cause;
  }
}

/**
 * @param {unknown} error
 * @returns {string}
 */
export const getFriendlyErrorMessage = (error) => {
  if (error instanceof ApiError) {
    return error.userMessage;
  }

  return FRIENDLY_UNEXPECTED_ERROR;
};

/**
 * @param {Response} response
 * @returns {Promise<unknown>}
 */
const parseResponseBody = async (response) => {
  const contentType = response.headers.get('content-type') ?? '';
  const raw = await response.text();

  if (!raw) {
    return null;
  }

  if (contentType.includes('application/json')) {
    try {
      return JSON.parse(raw);
    } catch (cause) {
      throw new ApiError(FRIENDLY_UNEXPECTED_ERROR, {
        status: response.status,
        cause,
      });
    }
  }

  return raw;
};

/**
 * Low-level request helper used by domain services.
 *
 * @param {string} url
 * @param {RequestInit} [options]
 * @returns {Promise<unknown>}
 */
export const apiRequest = async (url, options = {}) => {
  if (!url) {
    throw new ApiError(FRIENDLY_SERVER_ERROR);
  }

  let response;

  try {
    response = await fetch(url, {
      ...options,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers ?? {}),
      },
    });
  } catch (cause) {
    throw new ApiError(FRIENDLY_NETWORK_ERROR, { cause });
  }

  const body = await parseResponseBody(response);

  if (!response.ok) {
    throw new ApiError(FRIENDLY_SERVER_ERROR, {
      status: response.status,
      cause: body,
    });
  }

  return body;
};

/**
 * Send a JSON POST request.
 *
 * @param {string} url
 * @param {Record<string, unknown>} data
 * @returns {Promise<unknown>}
 */
export const postJson = async (url, data) =>
  apiRequest(url, {
    method: 'POST',
    body: JSON.stringify(data),
  });
