import { useCallback, useRef, useState } from 'react';
import { FEEDBACK_MAX_LENGTH } from '../utils/constants';
import { getFieldError, validateFeedbackForm } from '../utils/validators';
import { getFriendlyErrorMessage } from '../services/api';
import { submitFeedback } from '../services/feedbackService';

const initialValues = {
  studentName: '',
  email: '',
  courseName: '',
  rating: 0,
  feedbackMessage: '',
};

export const useFeedbackForm = () => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const isSubmittingRef = useRef(false);

  const clearStatusBanner = useCallback(() => {
    setStatus((current) =>
      current === 'success' || current === 'error' ? 'idle' : current,
    );
    setStatusMessage((current) => (current ? '' : current));
  }, []);

  const syncFieldError = useCallback((fieldName, nextValues) => {
    setErrors((previous) => {
      if (!previous[fieldName]) return previous;

      const message = getFieldError(fieldName, nextValues);
      if (!message) {
        const next = { ...previous };
        delete next[fieldName];
        return next;
      }

      if (previous[fieldName] === message) return previous;
      return { ...previous, [fieldName]: message };
    });
  }, []);

  const handleChange = useCallback(
    (event) => {
      const { name, value } = event.target;
      const nextValue =
        name === 'feedbackMessage' ? value.slice(0, FEEDBACK_MAX_LENGTH) : value;

      setValues((previous) => {
        const nextValues = { ...previous, [name]: nextValue };
        syncFieldError(name, nextValues);
        return nextValues;
      });

      clearStatusBanner();
    },
    [clearStatusBanner, syncFieldError],
  );

  const handleRatingChange = useCallback(
    (rating) => {
      setValues((previous) => {
        const nextValues = { ...previous, rating };
        syncFieldError('rating', nextValues);
        return nextValues;
      });

      clearStatusBanner();
    },
    [clearStatusBanner, syncFieldError],
  );

  const resetFormValues = useCallback(() => {
    setValues(initialValues);
    setErrors({});
  }, []);

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();

      if (isSubmittingRef.current) {
        return;
      }

      const { isValid, errors: nextErrors } = validateFeedbackForm(values);
      setErrors(nextErrors);

      if (!isValid) {
        setStatus('idle');
        setStatusMessage('');
        return;
      }

      isSubmittingRef.current = true;
      setStatus('submitting');
      setStatusMessage('');

      try {
        const result = await submitFeedback({
          studentName: values.studentName.trim(),
          email: values.email.trim(),
          courseName: values.courseName.trim(),
          rating: Number(values.rating),
          feedbackMessage: values.feedbackMessage.trim(),
        });

        resetFormValues();
        setStatus('success');
        setStatusMessage(result.message);
      } catch (error) {
        setStatus('error');
        setStatusMessage(getFriendlyErrorMessage(error));
      } finally {
        isSubmittingRef.current = false;
      }
    },
    [resetFormValues, values],
  );

  return {
    values,
    errors,
    status,
    statusMessage,
    isSubmitting: status === 'submitting',
    handleChange,
    handleRatingChange,
    handleSubmit,
  };
};
