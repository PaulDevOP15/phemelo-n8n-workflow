import { memo } from 'react';
import './ErrorMessage.css';

const ErrorMessage = ({ message, title = 'Something went wrong' }) => {
  if (!message) return null;

  return (
    <div className="error-message" role="alert" aria-live="assertive">
      <p className="error-message__title">{title}</p>
      <p className="error-message__text">{message}</p>
    </div>
  );
};

export default memo(ErrorMessage);
