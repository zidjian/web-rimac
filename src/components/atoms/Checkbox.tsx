import './Checkbox.scss';
import React from 'react';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: string;
    helperText?: string;
    error?: string;
    checkboxRef?: React.Ref<HTMLInputElement>;
}

export function Checkbox({
    label,
    helperText,
    error,
    checkboxRef,
    id,
    ...props
}: CheckboxProps) {
    const checkboxId = id || `checkbox-${label.replace(/\s+/g, '-').toLowerCase()}`;

    return (
        <div className={`checkbox${error ? ' checkbox--error' : ''}`}>
            <div className="checkbox__wrapper">
                <input
                    id={checkboxId}
                    type="checkbox"
                    className={`checkbox__field${error ? ' checkbox__field--error' : ''}`}
                    ref={checkboxRef}
                    aria-invalid={!!error}
                    aria-describedby={helperText || error ? `${checkboxId}-helper` : undefined}
                    {...props}
                />
                <label htmlFor={checkboxId} className="checkbox__label">
                    {label}
                </label>
            </div>
            {(error || helperText) && (
                <div
                    id={`${checkboxId}-helper`}
                    className={`checkbox__helper-text${error ? ' checkbox__helper-text--error' : ''}`}
                >
                    {error || helperText}
                </div>
            )}
        </div>
    );
}
