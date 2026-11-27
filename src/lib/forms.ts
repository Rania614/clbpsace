import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'
import { toApiError } from './api/errors'

/**
 * Maps Laravel 422 validation errors onto the matching form fields.
 * `fields` lists form fields whose names match the API, or maps API names
 * to form fields when they differ (e.g. `{ due_date: 'dueDate' }`).
 * Returns the general message so the caller can surface anything that
 * did not belong to a specific field.
 */
export function applyServerErrors<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[] | Readonly<Record<string, Path<T>>>,
) {
  const apiError = toApiError(error)
  const pairs: [string, Path<T>][] = Array.isArray(fields)
    ? fields.map((field) => [field, field])
    : Object.entries(fields)

  let matchedField = false
  for (const [apiField, formField] of pairs) {
    const message = apiError.fieldErrors[apiField]
    if (message) {
      setError(formField, { type: 'server', message })
      matchedField = true
    }
  }

  return matchedField ? null : apiError.message
}
