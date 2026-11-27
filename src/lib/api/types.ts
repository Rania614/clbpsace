export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

/** Dashboard-style collections: `{ items, pagination }`. */
export interface Listing<T> {
  items: T[]
  pagination: {
    current_page: number
    per_page: number
    total: number
  }
}

/** Laravel resource collections: `{ data, links, meta }`. */
export interface Paginator<T> {
  data: T[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

export interface Page<T> {
  items: T[]
  page: number
  totalPages: number
  total: number
}
