import { Check } from 'lucide-react'
import { useId, type InputHTMLAttributes, type Ref } from 'react'
import { cn } from '@/lib/cn'

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
  ref?: Ref<HTMLInputElement>
}

export function Checkbox({ label, id, className, ref, ...props }: CheckboxProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <label
      htmlFor={inputId}
      className={cn('text-body inline-flex cursor-pointer items-center gap-2 text-sm', className)}
    >
      <span className="relative inline-flex">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className="peer border-line checked:border-primary-500 checked:bg-primary-500 size-4 cursor-pointer appearance-none rounded border bg-white"
          {...props}
        />
        <Check
          aria-hidden
          strokeWidth={3}
          className="pointer-events-none absolute inset-0.5 size-3 text-white opacity-0 peer-checked:opacity-100"
        />
      </span>
      {label}
    </label>
  )
}
