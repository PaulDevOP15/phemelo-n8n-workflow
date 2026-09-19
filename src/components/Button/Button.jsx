import { memo } from 'react';
import './Button.css';

const Button = ({
  children,
  type = 'button',
  variant = 'primary',
  disabled = false,
  onClick,
  className = '',
  ariaBusy = false,
}) => {
  const classes = ['button', `button--${variant}`, className].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      aria-busy={ariaBusy || undefined}
    >
      {children}
    </button>
  );
};

export default memo(Button);
