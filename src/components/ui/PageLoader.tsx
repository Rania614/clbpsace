import { Spinner } from './Spinner'

export function PageLoader() {
  return (
    <div className="text-primary-500 grid min-h-dvh place-items-center">
      <Spinner className="size-8" />
    </div>
  )
}
