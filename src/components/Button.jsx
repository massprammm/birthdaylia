import { motion } from 'motion/react';
import './Button.css';

export default function Button({
  children,
  variant = 'primary',
  onClick,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <motion.button
      type={type}
      className={`btn btn-${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? undefined : { y: 3, scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 520, damping: 28 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
