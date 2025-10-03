import './Input.scss';
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    helperText?: string;
    error?: string;
    inputRef?: React.Ref<HTMLInputElement>;
    className?: string;
}

export function Input({
    label,
    helperText,
    error,
    inputRef,
    id,
    type = 'text',
    className = '',
    ...props
}: InputProps) {
    const inputId = id || `input-${label.replace(/\s+/g, '-').toLowerCase()}`;

    return (
        <div className={`input${error ? ' input--error' : ''}`}>
            <input
                id={inputId}
                type={type}
                className={`input__field${error ? ' input__field--error' : ''} ${className}`}
                placeholder=" "
                ref={inputRef}
                aria-invalid={!!error}
                aria-describedby={helperText || error ? `${inputId}-helper` : undefined}
                
                {...props}
            />
            <label htmlFor={inputId} className="input__label">
                {label}
            </label>
            {(error || helperText) && (
                <div
                    id={`${inputId}-helper`}
                    className={`input__helper-text${error ? ' input__helper-text--error' : ''}`}
                >
                    {error || helperText}
                </div>
            )}
        </div>
    );
}
