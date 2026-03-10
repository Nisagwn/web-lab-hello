/**
 * Button - 4 varyant (Primary, Secondary, Danger, Ghost) ve 3 boyut (sm, md, lg)
 * focus:ring ve disabled durumlarını destekler
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 focus:ring-primary/50',
    secondary: 'bg-secondary text-white hover:bg-secondary/90 focus:ring-secondary/50',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500/50',
    ghost:
      'bg-transparent text-primary hover:bg-primary/10 focus:ring-primary/50 border border-primary/30',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-inherit'

  const variantStyles = variants[variant] ?? variants.primary
  const sizeStyles = sizes[size] ?? sizes.md

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}
