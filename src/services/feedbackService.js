/**
 * Feedback domain service.
 * Builds the payload and posts it to the configured n8n webhook.
 */

import { getFeedbackWebhookUrl } from '../config/webhook';
import { SUCCESS_MESSAGE } from '../utils/constants';
import { postJson } from './api';

/**
 * @typedef {object} FeedbackFormData
 * @property {string} studentName
 * @property {string} email
 * @property {string} courseName
 * @property {number} rating
 * @property {string} feedbackMessage
 */

/**
 * @param {FeedbackFormData} formData
 */
export const buildFeedbackPayload = (formData) => ({
  studentName: formData.studentName,
  email: formData.email,
  courseName: formData.courseName,
  rating: formData.rating,
  feedbackMessage: formData.feedbackMessage,
  submittedAt: new Date().toISOString(),
});

/**
 * Submit student feedback to the n8n webhook.
 *
 * @param {FeedbackFormData} formData
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export const submitFeedback = async (formData) => {
  const payload = buildFeedbackPayload(formData);
  await postJson(getFeedbackWebhookUrl(), payload);

  return {
    success: true,
    message: SUCCESS_MESSAGE,
  };
};
