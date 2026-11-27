import type { Listing, Page, Paginator } from './types'

/** The API paginates in two formats; this reads either one. */
export function toPage<Raw, Item>(
  response: Listing<Raw> | Paginator<Raw>,
  mapItem: (raw: Raw) => Item,
): Page<Item> {
  if ('meta' in response) {
    const { current_page, last_page, total } = response.meta
    return {
      items: response.data.map(mapItem),
      page: current_page,
      totalPages: Math.max(1, last_page),
      total,
    }
  }

  const { current_page, per_page, total } = response.pagination
  return {
    items: response.items.map(mapItem),
    page: current_page,
    totalPages: Math.max(1, Math.ceil(total / per_page)),
    total,
  }
}
