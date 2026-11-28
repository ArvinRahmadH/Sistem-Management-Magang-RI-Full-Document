import React from 'react';
import './ui.css';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  helperText?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({
  label,
  error,
  helperText,
  required,
  id,
  className = '',
  ...rest
}) => {
  const textareaId = id || `textarea-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className={`ui-field ${className}`.trim()}>
      <label htmlFor={textareaId} className="ui-label">
        {label}
        {required && <span className="ui-required-mark" aria-hidden="true">*</span>}
      </label>
      <textarea
        id={textareaId}
        className={`ui-textarea ${error ? 'ui-textarea-error' : ''}`.trim()}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined}
        {...rest}
      />
      {error && (
        <span id={`${textareaId}-error`} className="ui-error-text" role="alert">
          {error}
        </span>
      )}
      {!error && helperText && (
        <span id={`${textareaId}-helper`} className="ui-helper-text">
          {helperText}
        </span>
      )}
    </div>
  );
};
