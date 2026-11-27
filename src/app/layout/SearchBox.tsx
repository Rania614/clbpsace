import { Search } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { cn } from '@/lib/cn'

interface SearchBoxProps {
  className?: string
  onSearch?: () => void
}

export function SearchBox({ className, onSearch }: SearchBoxProps) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const term = query.trim()
    if (!term) return

    navigate(`/projects?search=${encodeURIComponent(term)}`)
    setQuery('')
    onSearch?.()
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={cn('relative', className)}>
      <Search className="text-heading pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search"
        aria-label="Search projects"
        className="bg-canvas placeholder:text-heading focus:border-primary-500 h-10 w-full rounded-full border border-transparent pr-4 pl-9 text-sm outline-none"
      />
    </form>
  )
}
