import { ChevronDown } from 'lucide-react'
import { useId, type Ref, type SelectHTMLAttributes } from 'react'
import { fieldFrame, fieldLabel, fieldMessage } from './field-styles'

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: readonly { value: string; label: string }[]
  placeholder?: string
  error?: string
  ref?: Ref<HTMLSelectElement>
}

export function SelectField({
  label,
  options,
  placeholder,
  error,
  id,
  className,
  ref,
  ...selectProps
}: SelectFieldProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId

  return (
    <div className={className}>
      <div className={fieldFrame(Boolean(error), 'h-12')}>
        <label htmlFor={selectId} className={fieldLabel}>
          {label}
        </label>
        <select
          ref={ref}
          id={selectId}
          aria-invalid={Boolean(error)}
          className="text-heading h-full w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm outline-none"
          {...selectProps}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="text-subtle pointer-events-none absolute right-3 size-4" />
      </div>
      {error && <p className={fieldMessage(true)}>{error}</p>}
    </div>
  )
}
