import { memo } from 'react';
import Button from '../Button/Button';
import FormField from '../FormField/FormField';
import Rating from '../Rating/Rating';
import SuccessMessage from '../SuccessMessage/SuccessMessage';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import { FEEDBACK_MAX_LENGTH } from '../../utils/constants';
import './FeedbackForm.css';

const FeedbackForm = ({
  values,
  errors,
  status,
  statusMessage,
  isSubmitting = false,
  onChange,
  onRatingChange,
  onSubmit,
}) => {
  const characterCount = values.feedbackMessage.length;

  return (
    <form
      className="feedback-form"
      onSubmit={onSubmit}
      noValidate
      aria-busy={isSubmitting}
    >
      {status === 'success' ? <SuccessMessage message={statusMessage} /> : null}
      {status === 'error' ? <ErrorMessage message={statusMessage} /> : null}

      <FormField
        id="studentName"
        name="studentName"
        label="Student Name"
        value={values.studentName}
        onChange={onChange}
        error={errors.studentName}
        autoComplete="name"
        required
        disabled={isSubmitting}
      />

      <FormField
        id="email"
        name="email"
        label="Email Address"
        type="email"
        value={values.email}
        onChange={onChange}
        error={errors.email}
        autoComplete="email"
        required
        disabled={isSubmitting}
      />

      <FormField
        id="courseName"
        name="courseName"
        label="Course Name"
        value={values.courseName}
        onChange={onChange}
        error={errors.courseName}
        placeholder="e.g. Advanced Project Management"
        required
        disabled={isSubmitting}
      />

      <Rating
        value={values.rating}
        onChange={onRatingChange}
        error={errors.rating}
        label="Rating"
        required
        disabled={isSubmitting}
      />

      <FormField
        id="feedbackMessage"
        name="feedbackMessage"
        label="Feedback Message"
        as="textarea"
        value={values.feedbackMessage}
        onChange={onChange}
        error={errors.feedbackMessage}
        rows={5}
        maxLength={FEEDBACK_MAX_LENGTH}
        describedBy="feedbackMessage-count"
        required
        disabled={isSubmitting}
      >
        <p id="feedbackMessage-count" className="feedback-form__counter">
          {characterCount} / {FEEDBACK_MAX_LENGTH}
        </p>
      </FormField>

      <div className="feedback-form__actions">
        <Button type="submit" disabled={isSubmitting} ariaBusy={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
        </Button>
      </div>
    </form>
  );
};

export default memo(FeedbackForm);
