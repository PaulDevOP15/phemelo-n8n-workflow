/**
 * n8n webhook configuration.
 * Replace the placeholder URL here, or set VITE_N8N_WEBHOOK_URL in `.env`.
 */

const PLACEHOLDER_WEBHOOK_URL = 'https://pauldev.app.n8n.cloud/webhook-test/student-feedback';

const resolveWebhookUrl = () => {
  const fromEnv = import.meta.env.VITE_N8N_WEBHOOK_URL?.trim();
  return fromEnv || PLACEHOLDER_WEBHOOK_URL;
};

export const WEBHOOK_CONFIG = {
  /** Single source of truth for the feedback submission endpoint */
  url: resolveWebhookUrl(),
  placeholderUrl: PLACEHOLDER_WEBHOOK_URL,
};

export const getFeedbackWebhookUrl = () => WEBHOOK_CONFIG.url;
