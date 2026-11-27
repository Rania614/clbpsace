import { NavLink } from 'react-router'
import { cn } from '@/lib/cn'

interface TabNavProps {
  label: string
  tabs: readonly { label: string; to: string; end?: boolean }[]
}

export function TabNav({ label, tabs }: TabNavProps) {
  return (
    <nav aria-label={label} className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <ul className="flex min-w-max gap-2">
        {tabs.map((tab) => (
          <li key={tab.to}>
            <NavLink
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                cn(
                  'block border-b-2 px-4 py-2.5 text-base transition-colors',
                  isActive
                    ? 'border-primary-500 text-primary-500'
                    : 'text-subtle hover:text-heading border-transparent',
                )
              }
            >
              {tab.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
