import { memo } from 'react';
import './SuccessMessage.css';

const SuccessMessage = ({ message, title = 'Success' }) => {
  if (!message) return null;

  return (
    <div className="success-message" role="status" aria-live="polite">
      <p className="success-message__title">{title}</p>
      <p className="success-message__text">{message}</p>
    </div>
  );
};

export default memo(SuccessMessage);
