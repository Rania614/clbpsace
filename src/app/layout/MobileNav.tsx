import { X } from 'lucide-react'
import { useEffect } from 'react'
import { NavLink } from 'react-router'
import { Logo } from '@/components/ui/Logo'
import { cn } from '@/lib/cn'
import { mainNavigation } from './navigation'
import { SearchBox } from './SearchBox'

interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  return (
    <div
      className={cn('fixed inset-0 z-40 lg:hidden', !isOpen && 'pointer-events-none')}
      inert={!isOpen}
    >
      <div
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-black/30 transition-opacity',
          isOpen ? 'opacity-100' : 'opacity-0',
        )}
      />
      <aside
        id="mobile-navigation"
        className={cn(
          'bg-surface absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col gap-6 p-5 transition-transform',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="hover:bg-canvas grid size-9 place-items-center rounded-full"
          >
            <X className="size-5" />
          </button>
        </div>

        <SearchBox onSearch={onClose} />

        <nav aria-label="Main" className="flex flex-col gap-1">
          {mainNavigation.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-4 py-3 text-sm font-medium',
                  isActive ? 'bg-primary-500 text-white' : 'text-heading hover:bg-canvas',
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </div>
  )
}
