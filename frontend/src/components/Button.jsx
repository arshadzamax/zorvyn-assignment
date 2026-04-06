import { motion } from 'framer-motion';

const variants = {
  primary: 'btn btn-primary',
  blue: 'btn btn-blue',
  secondary: 'btn btn-secondary',
  ghost: 'btn btn-ghost',
  danger: 'btn btn-primary',
};

const sizes = {
  sm: 'btn-sm',
  md: '',
  lg: 'px-8 py-3',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  loading = false,
  disabled = false,
  type = 'button',
  onClick,
  ...props
}) {
  const base = variants[variant] || variants.primary;
  const sz = sizes[size] || '';

  return (
    <motion.button
      type={type}
      className={`${base} ${sz} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {loading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : null}
      {children}
    </motion.button>
  );
}
