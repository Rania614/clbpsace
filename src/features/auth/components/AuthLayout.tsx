import { Outlet } from 'react-router'
import { Logo } from '@/components/ui/Logo'

export function AuthLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center justify-between px-5 py-6 sm:px-12">
        <Logo />
      </header>
      <main className="flex flex-1 items-center justify-center px-4 pb-12">
        <Outlet />
      </main>
    </div>
  )
}
