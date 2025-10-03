import { Icon } from './Icon';
import './Select.scss';
import React from 'react';

interface SelectOption {
    value: string;
    label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    options: SelectOption[];
    helperText?: string;
    error?: string;
    selectRef?: React.Ref<HTMLSelectElement>;
    className?: string;
}

export function Select({
    options,
    helperText,
    error,
    selectRef,
    id,
    className = '',
    ...props
}: SelectProps) {
    const selectId = id || `select-field`;

    return (
        <div className={`select${error ? ' select--error' : ''}`}>
            <div className="select__container">
                <select
                    id={selectId}
                    className={`select__field${error ? ' select__field--error' : ''} ${className}`}
                    ref={selectRef}
                    aria-invalid={!!error}
                    aria-describedby={
                        helperText || error ? `${selectId}-helper` : undefined
                    }
                    {...props}>
                    {options.map(option => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                <Icon name="chevron-down" className="select__icon" />
            </div>
            {(error || helperText) && (
                <div
                    id={`${selectId}-helper`}
                    className={`select__helper-text${error ? ' select__helper-text--error' : ''}`}>
                    {error || helperText}
                </div>
            )}
        </div>
    );
}
