import { Eye, EyeOff, LockKeyhole } from 'lucide-react'
import { useState } from 'react'
import { TextField, type TextFieldProps } from './TextField'

type PasswordFieldProps = Omit<TextFieldProps, 'type' | 'icon' | 'trailing'>

export function PasswordField(props: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ToggleIcon = isVisible ? EyeOff : Eye

  return (
    <TextField
      {...props}
      type={isVisible ? 'text' : 'password'}
      icon={<LockKeyhole />}
      trailing={
        <button
          type="button"
          onClick={() => setIsVisible((visible) => !visible)}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          className="text-subtle hover:text-heading rounded p-1"
        >
          <ToggleIcon className="size-4" />
        </button>
      }
    />
  )
}
