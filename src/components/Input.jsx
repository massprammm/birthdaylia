import { useId } from 'react';
import { motion } from 'motion/react';
import './Input.css';

export default function Input({
  label,
  hint,
  type = 'text',
  value,
  onChange,
  placeholder,
  error = false,
  shakeKey = 0,
  className = '',
  ...props
}) {
  const inputId = useId();

  return (
    <motion.div
      className={`input-wrapper ${className}`}
      animate={error ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
      transition={{ duration: 0.3 }}
      key={error ? `err-${shakeKey}` : 'ok'}
    >
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`input ${error ? 'input-error' : ''}`}
        aria-invalid={error || undefined}
        {...props}
      />
      {hint && <span className="input-hint">{hint}</span>}
    </motion.div>
  );
}
