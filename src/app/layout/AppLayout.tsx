import { Menu } from 'lucide-react'
import { useCallback, useState } from 'react'
import { Outlet } from 'react-router'
import { Logo } from '@/components/ui/Logo'
import { MobileNav } from './MobileNav'
import { NavTabs } from './NavTabs'
import { NotificationBell } from './NotificationBell'
import { SearchBox } from './SearchBox'
import { UserMenu } from './UserMenu'

export function AppLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])

  return (
    <div className="min-h-dvh">
      <header className="bg-surface border-line-soft sticky top-0 z-20 border-b">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-3 px-4 sm:px-6 xl:px-12">
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            className="hover:bg-canvas -ml-2 grid size-10 place-items-center rounded-full lg:hidden"
          >
            <Menu className="size-5" />
          </button>

          <Logo className="mr-2 shrink-0 xl:mr-6" />
          <NavTabs />

          <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-1 sm:gap-3">
            <SearchBox className="hidden min-w-0 flex-1 md:block md:max-w-72" />
            <NotificationBell />
            <UserMenu />
          </div>
        </div>
      </header>

      <MobileNav isOpen={isMenuOpen} onClose={closeMenu} />

      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 xl:px-12">
        <Outlet />
      </main>
    </div>
  )
}
