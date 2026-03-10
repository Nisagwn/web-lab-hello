import { useId } from 'react'

/**
 * Input - label, error ve helpText prop'larını destekler
 * Hata durumunda kırmızı border (border-red-500) ve role='alert'
 */
export default function Input({
  label,
  error,
  helpText,
  id,
  className = '',
  ...props
}) {
  const generatedId = useId()
  const inputId = id ?? props.name ?? generatedId

  const inputStyles = [
    'w-full px-3 py-2 border rounded-lg transition-colors',
    'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-0',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    error ? 'border-red-500 focus:ring-red-500/50' : 'border-gray-300 dark:border-gray-600',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1 block text-sm font-medium">
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={
          [error && `${inputId}-error`, helpText && `${inputId}-help`]
            .filter(Boolean)
            .join(' ') || undefined
        }
        className={inputStyles}
        {...props}
      />
      {error && (
        <small
          id={`${inputId}-error`}
          className="mt-1 block text-sm text-red-500"
          role="alert"
        >
          {error}
        </small>
      )}
      {helpText && !error && (
        <small id={`${inputId}-help`} className="mt-1 block text-sm text-muted">
          {helpText}
        </small>
      )}
    </div>
  )
}
