import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import { cn } from '@/lib/cn'

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  icon?: ReactNode
  trailing?: ReactNode
  error?: string
  hint?: string
  ref?: Ref<HTMLInputElement>
}

export function TextField({
  label,
  icon,
  trailing,
  error,
  hint,
  id,
  className,
  ref,
  ...inputProps
}: TextFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const message = error ?? hint

  return (
    <div className={className}>
      <div
        className={cn(
          'bg-canvas relative flex h-12 items-center gap-2 rounded-lg border px-3 transition-colors',
          'focus-within:border-primary-500 focus-within:bg-surface',
          error ? 'border-danger-500' : 'border-line-strong',
        )}
      >
        <label
          htmlFor={inputId}
          className="bg-canvas text-subtle absolute -top-2 left-2.5 px-1 text-[11px] leading-4"
        >
          {label}
        </label>
        {icon && <span className="text-subtle [&_svg]:size-4">{icon}</span>}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={message ? messageId : undefined}
          className="placeholder:text-subtle text-heading h-full w-full min-w-0 bg-transparent text-sm outline-none"
          {...inputProps}
        />
        {trailing}
      </div>
      {message && (
        <p id={messageId} className={cn('mt-1.5 text-xs', error ? 'text-danger-500' : 'text-body')}>
          {message}
        </p>
      )}
    </div>
  )
}
