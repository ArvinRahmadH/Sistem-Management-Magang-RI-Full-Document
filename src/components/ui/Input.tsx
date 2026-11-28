import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import './ui.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
  showPasswordToggle?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  required,
  id,
  type = 'text',
  showPasswordToggle = false,
  className = '',
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const effectiveType = showPasswordToggle ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`ui-field ${className}`.trim()}>
      <label htmlFor={inputId} className="ui-label">
        {label}
        {required && <span className="ui-required-mark" aria-hidden="true">*</span>}
      </label>
      <div className="ui-input-wrapper">
        <input
          id={inputId}
          type={effectiveType}
          className={`ui-input ${showPasswordToggle ? 'ui-input-with-toggle' : ''} ${
            error ? 'ui-input-error' : ''
          }`.trim()}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...rest}
        />
        {showPasswordToggle && (
          <button
            type="button"
            className="ui-input-toggle-btn"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
            title={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && (
        <span id={`${inputId}-error`} className="ui-error-text" role="alert">
          {error}
        </span>
      )}
      {!error && helperText && (
        <span id={`${inputId}-helper`} className="ui-helper-text">
          {helperText}
        </span>
      )}
    </div>
  );
};
