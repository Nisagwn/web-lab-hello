/**
 * Card - Elevated, Outlined ve Filled varyantlarını destekler
 * Image, title ve footer alanları
 */
export default function Card({
  variant = 'elevated',
  image,
  title,
  children,
  footer,
  className = '',
}) {
  const variants = {
    elevated: 'bg-white dark:bg-surface shadow-lg rounded-lg overflow-hidden',
    outlined: 'bg-white dark:bg-surface border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden',
    filled: 'bg-gray-100 dark:bg-gray-800/50 rounded-lg overflow-hidden',
  }

  return (
    <article
      className={`${variants[variant] ?? variants.elevated} ${className}`.trim()}
    >
      {image && (
        <div className="overflow-hidden">
          {image}
        </div>
      )}
      <div className="p-4">
        {title && (
          <h3 className="text-lg font-semibold mb-2">{title}</h3>
        )}
        {children}
      </div>
      {footer && (
        <div className="px-4 py-3 bg-gray-50/50 dark:bg-gray-800/30 border-t border-gray-100 dark:border-gray-700/50">
          {footer}
        </div>
      )}
    </article>
  )
}
