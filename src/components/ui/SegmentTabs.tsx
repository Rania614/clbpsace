import { cn } from '@/lib/cn'

interface SegmentTabsProps<T extends string> {
  label: string
  items: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

/** Underlined tabs that switch content in place (for route-based tabs use TabNav). */
export function SegmentTabs<T extends string>({
  label,
  items,
  value,
  onChange,
}: SegmentTabsProps<T>) {
  return (
    <nav aria-label={label} className="-mx-4 mb-6 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <ul className="flex min-w-max gap-2">
        {items.map((item) => (
          <li key={item.value}>
            <button
              type="button"
              aria-current={value === item.value ? 'page' : undefined}
              onClick={() => onChange(item.value)}
              className={cn(
                'block border-b-2 px-4 py-2.5 text-base transition-colors',
                value === item.value
                  ? 'border-primary-500 text-primary-500'
                  : 'text-subtle hover:text-heading border-transparent',
              )}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
