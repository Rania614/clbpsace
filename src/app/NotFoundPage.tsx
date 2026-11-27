import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <div className="grid min-h-[60vh] place-items-center text-center">
      <div>
        <p className="text-primary-500 text-sm font-semibold">404</p>
        <h1 className="text-heading mt-2 text-3xl font-semibold">Page not found</h1>
        <p className="text-body mt-2 text-sm">
          The page you’re looking for doesn’t exist or was moved.
        </p>
        <Link
          to="/"
          className="bg-primary-500 hover:bg-primary-600 mt-6 inline-flex h-10 items-center rounded-full px-5 text-sm font-medium text-white"
        >
          Back to dashboard
        </Link>
      </div>
    </div>
  )
}
