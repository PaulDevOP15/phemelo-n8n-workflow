import { memo } from 'react';
import './FormField.css';

const FormField = ({
  id,
  name,
  label,
  value,
  onChange,
  error = '',
  type = 'text',
  as = 'input',
  required = false,
  disabled = false,
  autoComplete,
  placeholder,
  rows = 4,
  maxLength,
  describedBy,
  children,
}) => {
  const errorId = `${id}-error`;
  const descriptionIds = [error ? errorId : null, describedBy].filter(Boolean).join(' ') || undefined;
  const Control = as === 'textarea' ? 'textarea' : 'input';

  return (
    <div className="form-field">
      <label className="form-field__label" htmlFor={id}>
        {label}
        {required ? (
          <span className="form-field__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      <Control
        id={id}
        name={name}
        className={error ? 'form-field__control form-field__control--error' : 'form-field__control'}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={descriptionIds}
        autoComplete={autoComplete}
        placeholder={placeholder}
        maxLength={maxLength}
        {...(as === 'textarea' ? { rows } : { type })}
      />

      <div className="form-field__footer">
        {error ? (
          <p id={errorId} className="form-field__error" role="alert">
            {error}
          </p>
        ) : (
          <span className="form-field__footer-spacer" />
        )}
        {children}
      </div>
    </div>
  );
};

export default memo(FormField);
