import { Bell } from 'lucide-react'
import { useUnreadNotificationsCount } from '@/features/notifications/hooks'

export function NotificationBell() {
  const { data: unreadCount = 0 } = useUnreadNotificationsCount()
  const label = unreadCount > 0 ? `Notifications, ${unreadCount} unread` : 'Notifications'

  return (
    <button
      type="button"
      aria-label={label}
      className="text-heading hover:bg-canvas relative grid size-10 place-items-center rounded-full"
    >
      <Bell className="size-5" />
      {unreadCount > 0 && (
        <span className="bg-danger-500 absolute top-2 right-2.5 size-2 rounded-full ring-2 ring-white" />
      )}
    </button>
  )
}
