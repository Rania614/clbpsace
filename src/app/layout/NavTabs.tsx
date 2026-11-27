import { NavLink } from 'react-router'
import { cn } from '@/lib/cn'
import { mainNavigation } from './navigation'

export function NavTabs() {
  return (
    <nav
      aria-label="Main"
      className="bg-canvas hidden shrink-0 items-center rounded-full p-1 lg:flex"
    >
      {mainNavigation.map(({ label, to }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            cn(
              'rounded-full px-3 py-2 text-sm transition-colors xl:px-4',
              isActive ? 'bg-primary-500 text-white' : 'text-heading hover:bg-field',
            )
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
