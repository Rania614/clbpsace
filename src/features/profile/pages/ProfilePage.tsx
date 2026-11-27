import { useSearchParams } from 'react-router'
import { Card } from '@/components/ui/Card'
import { ErrorState } from '@/components/ui/ErrorState'
import { SegmentTabs } from '@/components/ui/SegmentTabs'
import { Skeleton } from '@/components/ui/Skeleton'
import { AssignedTasks } from '../components/AssignedTasks'
import { PasswordForm } from '../components/PasswordForm'
import { ProfileForm } from '../components/ProfileForm'
import { ProfileHeader } from '../components/ProfileHeader'
import { ProfileOverview } from '../components/ProfileOverview'
import { UploadedFiles } from '../components/UploadedFiles'
import { useProfile } from '../hooks'
import { profileTabs, type ProfileTab } from '../types'

function isProfileTab(value: string | null): value is ProfileTab {
  return profileTabs.some((tab) => tab.value === value)
}

export function ProfilePage() {
  const profile = useProfile()
  const [params, setParams] = useSearchParams()
  const requested = params.get('tab')
  const tab: ProfileTab = isProfileTab(requested) ? requested : 'overview'
  const selectTab = (next: ProfileTab) => setParams({ tab: next }, { replace: true })

  if (profile.isPending) {
    return (
      <div className="space-y-6">
        <Skeleton className="rounded-card h-44" />
        <Skeleton className="h-10 w-80" />
        <div className="grid gap-6 lg:grid-cols-5">
          <Skeleton className="rounded-card h-80 lg:col-span-2" />
          <Skeleton className="rounded-card h-80 lg:col-span-3" />
        </div>
      </div>
    )
  }

  if (profile.isError) {
    return (
      <Card>
        <ErrorState error={profile.error} onRetry={() => profile.refetch()} />
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <ProfileHeader profile={profile.data} onEdit={() => selectTab('settings')} />
      <div>
        <SegmentTabs
          label="Profile sections"
          items={profileTabs}
          value={tab}
          onChange={selectTab}
        />
        {tab === 'overview' && <ProfileOverview profile={profile.data} />}
        {tab === 'tasks' && <AssignedTasks />}
        {tab === 'files' && <UploadedFiles />}
        {tab === 'settings' && (
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <ProfileForm key={profile.dataUpdatedAt} user={profile.data.user} />
            </div>
            <div className="lg:col-span-2">
              <PasswordForm />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
