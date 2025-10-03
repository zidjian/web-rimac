import './Button.scss';
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    label: string;
}

export function Button({ label, ...props }: ButtonProps) {
    return (
        <button className="btn" {...props}>
            {label}
        </button>
    );
}
