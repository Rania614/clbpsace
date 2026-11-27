import { Search, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router'
import { Avatar } from '@/components/ui/Avatar'
import { EmptyState } from '@/components/ui/EmptyState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useProjectOptions } from '@/features/projects'
import { cn } from '@/lib/cn'

export function ChannelList() {
  const projects = useProjectOptions()
  const [isSearching, setIsSearching] = useState(false)
  const [query, setQuery] = useState('')

  const term = query.trim().toLowerCase()
  const channels = (projects.data ?? []).filter(({ name }) => name.toLowerCase().includes(term))

  const closeSearch = () => {
    setIsSearching(false)
    setQuery('')
  }

  return (
    <aside className="bg-surface shadow-card flex h-full min-h-0 flex-col rounded-2xl">
      <header className="border-line border-b px-4 pt-4 pb-3 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-heading text-3xl font-semibold">Chats</h1>
          <button
            type="button"
            onClick={() => (isSearching ? closeSearch() : setIsSearching(true))}
            aria-label={isSearching ? 'Close search' : 'Search channels'}
            className="text-heading hover:bg-canvas grid size-10 place-items-center rounded-full"
          >
            {isSearching ? <X className="size-5" /> : <Search className="size-5" />}
          </button>
        </div>
        {isSearching ? (
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search project chats"
            aria-label="Search project chats"
            className="bg-canvas focus:border-primary-500 mt-3 h-10 w-full rounded-full border border-transparent px-4 text-sm outline-none"
          />
        ) : (
          <p className="text-heading mt-3 text-lg font-medium">Project Chats</p>
        )}
      </header>

      <nav aria-label="Project chats" className="min-h-0 flex-1 overflow-y-auto p-2">
        {projects.isPending ? (
          <div className="space-y-2 p-2">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton key={index} className="h-14" />
            ))}
          </div>
        ) : channels.length === 0 ? (
          <EmptyState title={term ? 'No chats match your search' : 'No project chats yet'} />
        ) : (
          <ul className="space-y-1">
            {channels.map((channel) => (
              <li key={channel.id}>
                <NavLink
                  to={`/chats/${channel.id}`}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-xl px-3 py-3 transition-colors',
                      isActive ? 'bg-primary-50' : 'hover:bg-canvas',
                    )
                  }
                >
                  <Avatar name={channel.name} />
                  <span className="min-w-0">
                    <span className="text-heading block truncate text-sm font-medium">
                      {channel.name}
                    </span>
                    <span className="text-subtle block text-xs">Public Channel</span>
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </aside>
  )
}
