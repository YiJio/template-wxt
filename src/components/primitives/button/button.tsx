// packages
import type { ButtonHTMLAttributes } from 'react';
// styles
import './styles.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: 'primary' | 'outline' | 'danger';
}

export const Button = ({ variant = 'primary', className = '', ...props }: ButtonProps) => (
	<button className={`button button--${variant} ${className}`} {...props} />
);
