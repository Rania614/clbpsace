import { ChevronDown, LogOut, UserRound } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Avatar } from '@/components/ui/Avatar'
import { useAuth } from '@/features/auth/auth-context'
import { useDismiss } from '@/lib/hooks/use-dismiss'

export function UserMenu() {
  const { user, signOut } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setIsOpen(false), [])

  useDismiss(containerRef, isOpen, close)

  if (!user) return null

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="hover:bg-canvas flex items-center gap-2 rounded-full py-1 pr-1 pl-3"
      >
        <span className="hidden text-right sm:block">
          <span className="text-heading block text-sm font-semibold">{user.name}</span>
          {user.job_title && <span className="text-subtle block text-xs">{user.job_title}</span>}
        </span>
        <Avatar name={user.name} src={user.avatar_url} />
        <ChevronDown className="text-subtle size-4" />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="bg-surface shadow-pop absolute right-0 z-30 mt-2 w-48 overflow-hidden rounded-xl py-1"
        >
          <Link
            to="/profile"
            role="menuitem"
            onClick={close}
            className="text-heading hover:bg-canvas flex items-center gap-2 px-4 py-2.5 text-sm"
          >
            <UserRound className="size-4" />
            My profile
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={signOut}
            className="text-danger-500 hover:bg-danger-50 flex w-full items-center gap-2 px-4 py-2.5 text-sm"
          >
            <LogOut className="size-4" />
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}
