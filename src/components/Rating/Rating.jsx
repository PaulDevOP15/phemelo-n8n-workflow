import { memo, useState } from 'react';
import { RATING_MAX, RATING_MIN, RATING_OPTIONS } from '../../utils/constants';
import './Rating.css';

const Rating = ({
  id = 'rating',
  name = 'rating',
  value = 0,
  onChange,
  error = '',
  label = 'Rating',
  required = false,
  disabled = false,
}) => {
  const [hovered, setHovered] = useState(0);
  const displayValue = hovered || value;
  const errorId = `${id}-error`;
  const labelId = `${id}-label`;

  const handleSelect = (rating) => {
    if (disabled) return;
    onChange?.(rating);
  };

  const handleKeyDown = (event, rating) => {
    if (disabled) return;

    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      handleSelect(rating);
      return;
    }

    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = Math.min(RATING_MAX, (value || 0) + 1);
      handleSelect(next);
      document.getElementById(`${id}-${next}`)?.focus();
      return;
    }

    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      const previous = Math.max(RATING_MIN, (value || RATING_MIN) - 1);
      handleSelect(previous);
      document.getElementById(`${id}-${previous}`)?.focus();
    }
  };

  return (
    <fieldset className="rating" disabled={disabled}>
      <legend className="rating__label" id={labelId}>
        {label}
        {required ? (
          <span className="rating__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </legend>

      <div
        className="rating__stars"
        role="radiogroup"
        aria-labelledby={labelId}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onMouseLeave={() => setHovered(0)}
      >
        {RATING_OPTIONS.map((option) => {
          const optionId = `${id}-${option}`;
          const isActive = option <= displayValue;
          const isChecked = option === value;

          return (
            <button
              key={option}
              id={optionId}
              type="button"
              role="radio"
              name={name}
              className={isActive ? 'rating__star rating__star--active' : 'rating__star'}
              aria-checked={isChecked}
              aria-label={`${option} star${option === 1 ? '' : 's'}`}
              tabIndex={value === 0 ? (option === RATING_MIN ? 0 : -1) : isChecked ? 0 : -1}
              disabled={disabled}
              onMouseEnter={() => setHovered(option)}
              onFocus={() => setHovered(option)}
              onBlur={() => setHovered(0)}
              onClick={() => handleSelect(option)}
              onKeyDown={(event) => handleKeyDown(event, option)}
            >
              <span className="rating__icon" aria-hidden="true">
                ★
              </span>
            </button>
          );
        })}
      </div>

      {error ? (
        <p id={errorId} className="rating__error" role="alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
};

export default memo(Rating);
