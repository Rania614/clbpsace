import { useId, type Ref, type TextareaHTMLAttributes } from 'react'
import { fieldFrame, fieldLabel, fieldMessage } from './field-styles'

interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  error?: string
  ref?: Ref<HTMLTextAreaElement>
}

export function TextareaField({ label, error, id, className, ref, ...props }: TextareaFieldProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId

  return (
    <div className={className}>
      <div className={fieldFrame(Boolean(error), 'py-3')}>
        <label htmlFor={textareaId} className={fieldLabel}>
          {label}
        </label>
        <textarea
          ref={ref}
          id={textareaId}
          rows={3}
          aria-invalid={Boolean(error)}
          className="placeholder:text-subtle text-heading w-full resize-none bg-transparent text-sm outline-none"
          {...props}
        />
      </div>
      {error && <p className={fieldMessage(true)}>{error}</p>}
    </div>
  )
}
