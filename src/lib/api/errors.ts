import { isAxiosError } from 'axios'

type FieldErrors = Record<string, string>

interface ErrorBody {
  message?: string
  errors?: Record<string, string[]>
}

const FALLBACK_MESSAGE = 'Something went wrong. Please try again.'

export class ApiError extends Error {
  readonly status: number | null
  readonly fieldErrors: FieldErrors

  constructor(message: string, status: number | null, fieldErrors: FieldErrors = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

function flattenFieldErrors(errors: ErrorBody['errors']): FieldErrors {
  if (!errors) return {}

  return Object.fromEntries(
    Object.entries(errors)
      .filter(([, messages]) => messages.length > 0)
      .map(([field, messages]) => [field, messages[0]]),
  )
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error

  if (isAxiosError<ErrorBody>(error)) {
    if (!error.response) {
      return new ApiError('Unable to reach the server. Check your connection.', null)
    }

    const { status, data } = error.response
    return new ApiError(data?.message ?? FALLBACK_MESSAGE, status, flattenFieldErrors(data?.errors))
  }

  return new ApiError(FALLBACK_MESSAGE, null)
}

export function getErrorMessage(error: unknown) {
  return toApiError(error).message
}
