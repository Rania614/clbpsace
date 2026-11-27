import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Spinner } from './Spinner'

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors disabled:pointer-events-none',
  {
    variants: {
      variant: {
        primary:
          'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 disabled:bg-line disabled:text-muted',
        outline:
          'border border-primary-500 bg-surface text-primary-500 hover:bg-primary-50 disabled:border-line disabled:text-muted',
        secondary:
          'bg-secondary-500 text-white hover:bg-secondary-500/90 disabled:bg-line disabled:text-muted',
        danger:
          'bg-danger-500 text-white hover:bg-danger-500/90 disabled:bg-line disabled:text-muted',
        ghost: 'text-subtle hover:bg-field hover:text-heading disabled:text-muted',
        neutral:
          'border border-line bg-surface text-subtle hover:bg-canvas hover:text-heading disabled:text-muted',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-5 text-sm',
        lg: 'h-12 px-6 text-base',
        icon: 'size-10',
      },
      fullWidth: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  isLoading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

export function Button({
  className,
  variant,
  size,
  fullWidth,
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      {...props}
    >
      {isLoading ? <Spinner className="size-4" /> : leftIcon}
      {children}
      {!isLoading && rightIcon}
    </button>
  )
}
