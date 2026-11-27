import type { ReactNode } from 'react'

interface AuthCardProps {
  title: string
  subtitle: string
  children: ReactNode
  footer?: ReactNode
}

export function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
  return (
    <div className="bg-surface shadow-pop w-full max-w-[600px] rounded-3xl px-5 py-10 sm:px-16 sm:py-12">
      <div className="mb-6 text-center">
        <h1 className="text-heading text-3xl font-semibold">{title}</h1>
        <p className="text-body mt-2 text-sm">{subtitle}</p>
      </div>
      {children}
      {footer && <p className="text-body mt-6 text-center text-sm">{footer}</p>}
    </div>
  )
}
